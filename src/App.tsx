import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReduced, useRoute } from "./lib/core";
import { Footer, Header } from "./components/Chrome";
import Home from "./pages/Home";
import About from "./pages/About";
import Podcast from "./pages/Podcast";
import Books from "./pages/Books";
import Journal, { ArticleView } from "./pages/Journal";
import Contact from "./pages/Contact";

gsap.registerPlugin(ScrollTrigger);

function View({ path }: { path: string }) {
  if (path.startsWith("/journal/")) return <ArticleView id={path.slice("/journal/".length)} />;
  switch (path) {
    case "/about":
      return <About />;
    case "/podcast":
      return <Podcast />;
    case "/books":
      return <Books />;
    case "/journal":
      return <Journal />;
    case "/contact":
      return <Contact />;
    case "/":
    case "":
      return <Home />;
    default:
      return <Home />;
  }
}

export default function App() {
  const { path, hash } = useRoute();
  const mainRef = useRef<HTMLElement>(null);

  /* page transition + scroll restoration */
  useLayoutEffect(() => {
    const el = mainRef.current;
    let raf = 0;

    if (hash) {
      raf = requestAnimationFrame(() => {
        const target = document.getElementById(hash);
        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - 110;
          window.scrollTo({ top, behavior: prefersReduced() ? "auto" : "smooth" });
        } else {
          window.scrollTo({ top: 0 });
        }
      });
    } else {
      window.scrollTo({ top: 0 });
    }

    if (el) {
      if (prefersReduced()) {
        gsap.set(el, { opacity: 1, y: 0 });
      } else {
        gsap.fromTo(
          el,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, ease: "power2.out", clearProps: "transform" },
        );
      }
    }

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 320);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [path, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-oat">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-forest focus:px-4 focus:py-2 focus:text-oat"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" ref={mainRef} className="flex-1">
        <View path={path} />
      </main>
      <Footer />
    </div>
  );
}
