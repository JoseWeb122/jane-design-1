import { useMemo, useRef, useState } from "react";
import { Reveal, cx } from "../lib/core";
import { Btn, Heading, Label, Section, SmartImg } from "../components/ui";
import { EpisodeCard, Player } from "../components/blocks";
import { EPISODES, PODCAST, THEMES } from "../data";
import { IMG } from "../assets/images";

export default function Podcast() {
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState("All");
  const [selectedId, setSelectedId] = useState(EPISODES[0].id);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EPISODES.filter((e) => {
      const matchesTheme = theme === "All" || e.theme === theme;
      if (!matchesTheme) return false;
      if (!q) return true;
      return (
        e.title.toLowerCase().includes(q) ||
        e.guest.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        (e.role ?? "").toLowerCase().includes(q)
      );
    });
  }, [query, theme]);

  const selectedIndex = Math.max(
    0,
    filtered.findIndex((e) => e.id === selectedId),
  );
  const selected = filtered[selectedIndex] ?? EPISODES[0];

  const step = (dir: 1 | -1) => {
    if (filtered.length === 0) return;
    const next = (selectedIndex + dir + filtered.length) % filtered.length;
    setSelectedId(filtered[next].id);
    const el = document.getElementById(filtered[next].id);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const clear = () => {
    setQuery("");
    setTheme("All");
  };

  return (
    <>
      {/* ── masthead ── */}
      <Section folio="01" marker="The Podcast" tone="oat" className="pb-16 pt-14 lg:pb-20 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-moss" aria-hidden />
                <Label className="text-moss">Hosted by Jane Leder</Label>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-7 font-display text-h1 font-light leading-[0.98] tracking-[-0.03em] text-forest">
                Older Women &amp; Friends:{" "}
                <span className="italic text-moss">Stories of Aging Well</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="measure mt-8 text-[1.05rem] leading-[1.8] text-charcoal/82">
                {PODCAST.about[1]}
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="measure mt-5 text-[1.05rem] leading-[1.8] text-charcoal/82">
                {PODCAST.about[2]}
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <blockquote className="mt-9 border-l-2 border-fern pl-6">
                <p className="font-display text-[1.4rem] font-light italic leading-[1.45] text-forest">
                  {PODCAST.closingLine}
                </p>
              </blockquote>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Btn href={PODCAST.links.apple} size="lg">
                  Listen on Apple Podcasts
                </Btn>
                <Btn href={PODCAST.links.amazon} variant="outline" size="lg">
                  Amazon Music
                </Btn>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal wipe delay={0.15}>
              <SmartImg
                src={IMG.podcastCover}
                alt={`${PODCAST.title} cover artwork`}
                className="aspect-square w-full bg-sage/40 shadow-[0_40px_80px_-48px_rgba(36,51,42,0.9)]"
              />
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-7 border-t border-forest/15 pt-6">
                <Label className="text-taupe">What it's about</Label>
                <p className="mt-4 text-[0.97rem] leading-[1.72] text-charcoal/78">
                  {PODCAST.about[3]}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ── library ── */}
      <Section
        folio="02"
        marker="Episode Library"
        tone="ivory"
        id="episodes"
        className="border-t border-forest/12 py-16 lg:py-24"
      >
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <Heading
            eyebrow={`${EPISODES.length} episodes and counting`}
            title={
              <>
                The episode <span className="italic text-moss">library</span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                className="label flex items-center gap-2 border border-forest/25 px-5 py-3.5 text-forest transition-colors duration-300 hover:border-forest hover:bg-forest hover:text-oat"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="label flex items-center gap-2 border border-forest/25 px-5 py-3.5 text-forest transition-colors duration-300 hover:border-forest hover:bg-forest hover:text-oat"
              >
                Next →
              </button>
            </div>
          </Reveal>
        </div>

        {/* controls */}
        <Reveal delay={0.06}>
          <div className="mt-10 border-y border-forest/15 py-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
              <div className="lg:w-80">
                <label htmlFor="ep-search" className="label-sm block text-taupe">
                  Search episodes
                </label>
                <div className="flex items-center gap-3 border-b border-forest/30 pb-2 focus-within:border-forest">
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0 text-taupe"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-4-4" />
                  </svg>
                  <input
                    id="ep-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Guest, topic or title…"
                    className="w-full bg-transparent text-[0.95rem] text-charcoal placeholder:text-taupe/75 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex-1">
                <span className="label-sm block text-taupe">Browse by theme</span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["All", ...THEMES].map((t) => {
                    const active = theme === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTheme(t)}
                        aria-pressed={active}
                        className={cx(
                          "label border px-3.5 py-2 transition-all duration-300",
                          active
                            ? "border-forest bg-forest text-oat"
                            : "border-forest/25 text-charcoal/75 hover:border-forest hover:text-forest",
                        )}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:text-right">
                <span className="label-sm block text-taupe">Results</span>
                <span className="mt-1 block font-display text-[2rem] leading-none text-forest tabular-nums">
                  {filtered.length}
                  <span className="text-[1.1rem] text-taupe"> / {EPISODES.length}</span>
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_360px] lg:gap-12">
          {/* list */}
          <div ref={listRef}>
            {filtered.length === 0 ? (
              <div className="border border-dashed border-forest/30 px-6 py-16 text-center">
                <span className="folio text-[4rem] text-sage">00</span>
                <h3 className="mt-4 font-display text-[1.7rem] text-forest">
                  No episodes match that search.
                </h3>
                <p className="mx-auto mt-3 max-w-md text-[0.95rem] text-charcoal/70">
                  Try a guest name — “Gendron”, “Beckton”, “Norton” — or browse one of the themes
                  instead.
                </p>
                <div className="mt-6 flex justify-center">
                  <Btn variant="outline" onClick={clear}>
                    Clear filters
                  </Btn>
                </div>
              </div>
            ) : (
              filtered.map((ep, i) => (
                <Reveal key={ep.id} delay={Math.min(i, 4) * 0.04}>
                  <EpisodeCard
                    ep={ep}
                    index={EPISODES.findIndex((e) => e.id === ep.id)}
                    selected={ep.id === selected.id}
                    onSelect={() => setSelectedId(ep.id)}
                  />
                </Reveal>
              ))
            )}
            {filtered.length > 0 && (
              <div className="mt-8 flex items-center justify-between border-t border-forest/15 pt-6">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="label text-forest transition-colors hover:text-moss"
                >
                  ← Previous episode
                </button>
                <span className="label-sm text-taupe tabular-nums">
                  {selectedIndex + 1} of {filtered.length}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="label text-forest transition-colors hover:text-moss"
                >
                  Next episode →
                </button>
              </div>
            )}
          </div>

          {/* sticky player rail */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="border border-forest/20 bg-oat p-6">
              <Label className="text-moss">Now selected</Label>
              <h3 className="mt-4 font-display text-[1.5rem] font-normal leading-[1.2] text-forest">
                {selected.title}
              </h3>
              <p className="mt-2.5 text-[0.9rem] text-charcoal/75">
                <span className="font-medium text-forest">{selected.guest}</span>
                {selected.role ? <span className="text-charcoal/60"> — {selected.role}</span> : null}
              </p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
                <span className="label-sm text-taupe">{selected.date ?? "Date not listed"}</span>
                <span className="label-sm text-taupe">{selected.theme}</span>
              </div>
            </div>
            <div className="-mt-px">
              <Player ep={selected} index={selectedIndex} total={filtered.length} />
            </div>
            <p className="mt-4 text-[0.78rem] leading-relaxed text-taupe">
              Jane's episodes are hosted on Apple Podcasts, Amazon Music and the podcast app of
              your choice. No audio file is embedded on this site.
            </p>
          </aside>
        </div>
      </Section>

      {/* ── themes band ── */}
      <Section
        folio="03"
        marker="Themes"
        tone="fern"
        className="grain relative overflow-hidden py-16 lg:py-24"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[2rem] font-light leading-[1.08] text-deep sm:text-[2.6rem]">
              Six questions the show keeps asking
            </h2>
            <p className="mt-5 max-w-md text-[0.98rem] leading-[1.72] text-deep/85">
              Whether you're in your 50s, 60s, 70s, 80s or beyond, you'll find thoughtful
              conversations, fresh perspectives, practical insights, and plenty of reasons to
              embrace the next chapter.
            </p>
            <div className="mt-8">
              <Btn href={PODCAST.links.apple} variant="light">
                Subscribe to the show
              </Btn>
            </div>
          </div>
          <ol className="grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:col-span-7">
            {THEMES.map((t, i) => (
              <Reveal
                as="li"
                key={t}
                delay={i * 0.05}
                className="flex items-baseline gap-4 border-b border-deep/30 py-4"
              >
                  <span className="font-display text-[1.4rem] font-light text-deep/50 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[1.35rem] font-light text-deep">{t}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>
    </>
  );
}
