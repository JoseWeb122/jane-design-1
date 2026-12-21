import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── Hash router ─────────────────────────────────────────────────────────── */
export type Route = { path: string; hash: string };

function parse(): Route {
  const raw = window.location.hash.replace(/^#/, "");
  if (!raw) return { path: "/", hash: "" };
  const i = raw.indexOf("#");
  if (i === -1) return { path: raw || "/", hash: "" };
  return { path: raw.slice(0, i) || "/", hash: raw.slice(i + 1) };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === "undefined" ? { path: "/", hash: "" } : parse(),
  );
  useEffect(() => {
    const onHash = () => setRoute(parse());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return route;
}

export function navigate(to: string) {
  const next = "#" + (to.startsWith("/") ? to : "/" + to);
  if (window.location.hash === next) {
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.location.hash = next;
  }
}

export function Link({
  to,
  children,
  className,
  onClick,
  ...rest
}: {
  to: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <a
      href={"#" + (to.startsWith("/") ? to : "/" + to)}
      className={className}
      onClick={onClick}
      {...rest}
    >
      {children}
    </a>
  );
}

/* ── Scroll reveal ───────────────────────────────────────────────────────── */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  wipe = false,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  wipe?: boolean;
  as?: "div" | "section" | "li" | "article" | "header";
}) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) {
      gsap.set(el, { opacity: 1, y: 0, clipPath: "none" });
      return;
    }
    gsap.set(el, { y, clipPath: wipe ? "inset(0 0 100% 0)" : "none" });

    const play = () =>
      gsap.to(el, {
        opacity: 1,
        y: 0,
        clipPath: wipe ? "inset(0 0 0% 0)" : "none",
        duration: wipe ? 1.1 : 0.85,
        delay,
        ease: "power3.out",
        onComplete: wipe
          ? // drop the clip entirely, otherwise the finished inset() keeps
            // clipping shadows, corner rules and anything that bleeds out
            () => gsap.set(el, { clearProps: "clipPath" })
          : undefined,
      });

    // Already on screen at mount — play immediately rather than trusting a
    // ScrollTrigger refresh that may arrive after first paint.
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.9) {
      const t = window.setTimeout(play, 30);
      return () => window.clearTimeout(t);
    }

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      onEnter: play,
    });
    return () => st.kill();
  }, [delay, y, wipe]);

  return (
    <Tag
      ref={ref as never}
      data-reveal={wipe ? "wipe" : ""}
      className={className}
    >
      {children}
    </Tag>
  );
}

/* ── Parallax ────────────────────────────────────────────────────────────── */
export function Parallax({
  children,
  className,
  amount = 60,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    const tw = gsap.to(el, {
      y: amount,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
    });
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
    };
  }, [amount]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* ── Display type that inks in line by line ──────────────────────────────── */
export function InkLines({
  lines,
  className,
  delay = 0.15,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLElement>("[data-line]"));
    if (prefersReduced()) {
      gsap.set(spans, { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.set(spans, { opacity: 0, yPercent: 60 });
      gsap.to(spans, {
        opacity: 1,
        yPercent: 0,
        duration: 1.05,
        delay,
        stagger: 0.13,
        ease: "power4.out",
      });
    }, el);
    return () => ctx.revert();
  }, [delay]);

  return (
    <h1 ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <span data-line className="block">
            {l}
          </span>
        </span>
      ))}
    </h1>
  );
}

export function useOnRoute(path: string, fn: () => void) {
  useEffect(() => {
    fn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);
}
