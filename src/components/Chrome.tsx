import { useEffect, useRef, useState } from "react";
import { Link, cx, navigate, useRoute } from "../lib/core";
import { Btn, Label } from "./ui";
import { NAV, PODCAST, SITE, SOCIAL, BOOKS } from "../data";

/* ── Wordmark ────────────────────────────────────────────────────────────── */
export function Wordmark({ tone = "forest", compact = false }: { tone?: "forest" | "oat"; compact?: boolean }) {
  const color = tone === "forest" ? "text-forest" : "text-oat";
  return (
    <Link to="/" className="group block shrink-0" aria-label="Jane Leder — home">
      <span
        className={cx(
          "block font-display font-light leading-[0.9] tracking-[-0.015em] transition-opacity duration-300 group-hover:opacity-70",
          color,
          compact ? "text-[1.55rem]" : "text-[1.75rem] sm:text-[2rem]",
        )}
      >
        Jane Leder
      </span>
      <span
        className={cx(
          "label mt-1.5 block",
          tone === "forest" ? "text-taupe" : "text-oat/60",
          compact && "text-[0.55rem]",
        )}
      >
        Author&nbsp;&nbsp;|&nbsp;&nbsp;Podcaster&nbsp;&nbsp;|&nbsp;&nbsp;Blogger
      </span>
    </Link>
  );
}

/* ── Desktop nav item with optional dropdown ─────────────────────────────── */
function NavItem({
  item,
  active,
  onNavigate,
}: {
  item: (typeof NAV)[number];
  active: boolean;
  onNavigate: () => void;
}) {
  if (!item.children) {
    return (
      <Link
        to={item.to}
        onClick={onNavigate}
        className={cx(
          "label label-nav relative py-2 transition-colors duration-300",
          active ? "text-forest" : "text-charcoal/70 hover:text-forest",
        )}
        aria-current={active ? "page" : undefined}
      >
        {item.label}
        <span
          className={cx(
            "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-forest transition-transform duration-300",
            active ? "scale-x-100" : "scale-x-0",
          )}
        />
      </Link>
    );
  }

  return (
    <div className="group relative">
      <Link
        to={item.to}
        onClick={onNavigate}
        className={cx(
          "label label-nav relative flex items-center gap-1.5 py-2 transition-colors duration-300",
          active ? "text-forest" : "text-charcoal/70 hover:text-forest",
        )}
        aria-current={active ? "page" : undefined}
      >
        {item.label}
        <svg
          aria-hidden
          viewBox="0 0 12 12"
          className="h-2.5 w-2.5 transition-transform duration-300 group-hover:translate-y-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M2 4.5L6 8.5l4-4" />
        </svg>
        <span
          className={cx(
            "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-forest transition-transform duration-300",
            active ? "scale-x-100" : "scale-x-0",
          )}
        />
      </Link>

      <div className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="border border-forest/15 bg-ivory p-2 shadow-[0_24px_48px_-30px_rgba(36,51,42,0.55)]">
          {item.children.map((c) =>
            "href" in c && c.href ? (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer noopener"
                className="block px-3 py-2.5 font-sans text-[0.82rem] leading-snug text-charcoal/75 transition-colors duration-200 hover:bg-forest hover:text-oat"
              >
                {c.label} <span aria-hidden>↗</span>
              </a>
            ) : (
              <Link
                key={c.label}
                to={(c as { to: string }).to}
                onClick={onNavigate}
                className="block px-3 py-2.5 font-sans text-[0.82rem] leading-snug text-charcoal/80 transition-colors duration-200 hover:bg-forest/10 hover:text-forest"
              >
                {c.label}
              </Link>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Header ──────────────────────────────────────────────────────────────── */
export function Header() {
  const { path } = useRoute();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMobile(false);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = open || mobile ? "hidden" : "";
    if (open) setTimeout(() => firstLink.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, mobile]);

  return (
    <>
      <header className="sticky top-0 z-50">
        {/* printer's registration rule */}
        <div className="h-px w-full bg-sage" />

        {/* issue strip — collapses on scroll */}
        <div
          className={cx(
            "hidden overflow-hidden bg-forest transition-all duration-500 ease-out md:block",
            scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100",
          )}
        >
          <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-6 sm:px-8 lg:px-14">
            <span className="label text-oat/60">
              Stories of Aging Well — Issue No.&nbsp;01
            </span>
            <a
              href={`mailto:${SITE.email}`}
              className="label text-oat/60 transition-colors hover:text-oat"
            >
              {SITE.email}
            </a>
          </div>
        </div>

        <div
          className={cx(
            "transition-all duration-400",
            scrolled
              ? "border-b border-forest/12 bg-oat/92 backdrop-blur-md"
              : "border-b border-transparent bg-oat",
          )}
        >
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-6 py-4 sm:px-8 lg:px-14">
            <Wordmark compact={scrolled} />

            {/* Desktop nav */}
            <nav aria-label="Primary" className="hidden items-center gap-4 xl:flex 2xl:gap-7">
              {NAV.map((item) => (
                <NavItem
                  key={item.label}
                  item={item}
                  active={path === item.to}
                  onNavigate={() => setOpen(false)}
                />
              ))}
            </nav>

            <div className="hidden xl:block">
              <Btn href={PODCAST.links.apple} size="md">
                Listen to the Podcast
              </Btn>
            </div>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMobile((v) => !v)}
              aria-expanded={mobile}
              aria-label={mobile ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] border border-forest/25 transition-colors hover:border-forest xl:hidden"
            >
              <span
                className={cx(
                  "block h-px w-5 bg-forest transition-transform duration-300",
                  mobile && "translate-y-[3px] rotate-45",
                )}
              />
              <span
                className={cx(
                  "block h-px w-5 bg-forest transition-transform duration-300",
                  mobile && "-translate-y-[3px] -rotate-45",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile panel */}
      <div
        className={cx(
          "fixed inset-0 z-40 bg-oat transition-all duration-400 xl:hidden",
          mobile
            ? "visible pointer-events-auto opacity-100"
            : "invisible pointer-events-none opacity-0",
        )}
        aria-hidden={!mobile}
      >
        <div className="flex h-full flex-col overflow-y-auto px-6 pb-10 pt-28 sm:px-8">
          <Label className="text-taupe">Navigation</Label>
          <nav aria-label="Mobile" className="mt-6 flex flex-col">
            {NAV.map((item, i) => (
              <div
                key={item.label}
                className="border-b border-forest/12"
                style={{
                  transitionDelay: `${60 + i * 45}ms`,
                  transitionProperty: "opacity, transform",
                  transitionDuration: "500ms",
                  opacity: mobile ? 1 : 0,
                  transform: mobile ? "translateY(0)" : "translateY(14px)",
                }}
              >
                <Link
                  to={item.to}
                  onClick={() => setMobile(false)}
                  className={cx(
                    "block py-4 font-display text-[2rem] font-light leading-tight transition-colors",
                    path === item.to ? "text-moss" : "text-forest",
                  )}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="-mt-1 flex flex-wrap gap-x-5 gap-y-1 pb-4">
                    {item.children.map((c) =>
                      "href" in c && c.href ? (
                        <a
                          key={c.label}
                          href={c.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="label-sm text-taupe hover:text-forest"
                        >
                          {c.label} ↗
                        </a>
                      ) : (
                        <Link
                          key={c.label}
                          to={c.to!}
                          onClick={() => setMobile(false)}
                          className="label-sm text-taupe hover:text-forest"
                        >
                          {c.label}
                        </Link>
                      ),
                    )}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="mt-8">
              <Btn href={PODCAST.links.apple} size="lg" className="w-full justify-center">
                Listen to the Podcast
              </Btn>
          </div>
          <p className="label mt-8 text-taupe">
            {BOOKS.length} books · {PODCAST.title}
          </p>
        </div>
      </div>

    </>
  );
}

/* ── Footer ──────────────────────────────────────────────────────────────── */
export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "ok">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("ok");
  };

  return (
    <footer className="relative bg-forest text-oat">
      <div className="mx-auto max-w-[1440px] px-6 pb-10 pt-16 sm:px-8 lg:px-14 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Wordmark tone="oat" />
            <p className="mt-6 max-w-xs text-[0.92rem] leading-relaxed text-oat/70">
              Award-winning author, blogger and host of{" "}
              <em className="font-display text-[1.05rem] italic text-oat/90">
                Older Women &amp; Friends
              </em>{" "}
              — real women, real experts, real talk about older women aging well.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="label text-oat/60 transition-colors duration-300 hover:text-oat"
                >
                  {s.label} <span aria-hidden>↗</span>
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <Label tone="sage">Explore</Label>
            <ul className="mt-5 space-y-2.5">
              {NAV.filter((n) => !n.children).map((n) => (
                <li key={n.label}>
                  <Link
                    to={n.to}
                    className="text-[0.94rem] text-oat/75 transition-colors duration-300 hover:text-oat"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/books"
                  className="text-[0.94rem] text-oat/75 transition-colors duration-300 hover:text-oat"
                >
                  Books
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <Label tone="sage">Listen</Label>
            <ul className="mt-5 space-y-2.5">
              <li>
                <a
                  href={PODCAST.links.apple}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[0.94rem] text-oat/75 transition-colors hover:text-oat"
                >
                  Apple Podcasts <span aria-hidden>↗</span>
                </a>
              </li>
              <li>
                <a
                  href={PODCAST.links.amazon}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[0.94rem] text-oat/75 transition-colors hover:text-oat"
                >
                  Amazon Music <span aria-hidden>↗</span>
                </a>
              </li>
              <li>
                <Link
                  to="/podcast"
                  className="text-[0.94rem] text-oat/75 transition-colors hover:text-oat"
                >
                  All episodes
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <Label tone="sage">Newsletter</Label>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-oat/70">
              New episodes, thoughtful writing and conversations about living with curiosity.
            </p>
            {status === "ok" ? (
              <p role="status" className="mt-5 border border-oat/30 px-4 py-3 text-[0.86rem] text-oat/90">
                You're on the list — this demo doesn't store your address.
              </p>
            ) : (
              <form onSubmit={submit} noValidate className="mt-5">
                <label htmlFor="foot-email" className="label-sm block text-oat/55">
                  Email address
                </label>
                <input
                  id="foot-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  aria-invalid={status === "error"}
                  placeholder="you@example.com"
                  className="mt-1 w-full border-0 border-b border-oat/35 bg-transparent px-0 py-2.5 text-[0.94rem] text-oat placeholder:text-oat/35 focus:border-oat focus:outline-none"
                />
                {status === "error" && (
                  <p role="alert" className="mt-1.5 text-[0.75rem] text-[#E7B9A6]">
                    Please enter a valid email address.
                  </p>
                )}
                <button
                  type="submit"
                  className="label mt-4 border-b border-oat/40 pb-1 text-oat transition-colors hover:border-oat"
                >
                  Join the Community →
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-oat/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label-sm text-oat/50">
            © {new Date().getFullYear()} Jane Leder. All rights reserved.
          </p>
          <p className="label-sm text-oat/45">
            Photography © Jackie Jasperson &amp; Frances Iacuzzi · Evanston, Illinois
          </p>
        </div>
      </div>
    </footer>
  );
}

export { navigate };
