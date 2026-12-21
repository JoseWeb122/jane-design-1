import { useEffect, useRef, useState } from "react";
import { Link, cx } from "../lib/core";
import { Btn, Label, SmartImg } from "./ui";
import type { Article, Book, Episode } from "../data";
import { IMG } from "../assets/images";

/* ══ EPISODE ═════════════════════════════════════════════════════════════ */

export function EpisodeCard({
  ep,
  index,
  variant = "row",
  defaultOpen = false,
  onSelect,
  selected = false,
}: {
  ep: Episode;
  index: number;
  variant?: "row" | "tile";
  defaultOpen?: boolean;
  onSelect?: () => void;
  selected?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  if (variant === "tile") {
    return (
      <article className="flex h-full flex-col border border-deep/25 bg-ivory p-6 transition-all duration-400 hover:-translate-y-1 hover:border-deep/60 hover:shadow-[0_24px_44px_-32px_rgba(36,51,42,0.7)]">
        <div className="flex items-baseline justify-between gap-4">
          <span className="folio text-[2.6rem] text-moss">
            {String(index + 1).padStart(2, "0")}
          </span>
          <Label tone="forest" className="text-right">
            {ep.theme}
          </Label>
        </div>
        <h3 className="mt-4 font-display text-[1.42rem] font-normal leading-[1.2] text-forest">
          {ep.title}
        </h3>
        <p className="mt-2 text-[0.86rem] text-charcoal/70">
          with <span className="text-forest">{ep.guest}</span>
          {ep.role ? ` · ${ep.role}` : ""}
        </p>
        <p className="mt-4 flex-1 text-[0.9rem] leading-relaxed text-charcoal/75">
          {ep.description}
        </p>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-forest/15 pt-4">
          <span className="label-sm text-taupe">{ep.date ?? "Date not listed"}</span>
          <a
            href={ep.href}
            target="_blank"
            rel="noreferrer noopener"
            className="label flex items-center gap-2 text-forest transition-colors hover:text-moss"
          >
            <span aria-hidden className="flex h-7 w-7 items-center justify-center rounded-full border border-forest/45">
              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 translate-x-px" fill="currentColor">
                <path d="M2 1l8 5-8 5z" />
              </svg>
            </span>
            Listen
          </a>
        </div>
      </article>
    );
  }

  return (
    <article
      id={ep.id}
      className={cx(
        "group relative scroll-mt-32 border-t border-forest/15 py-7 transition-colors duration-400",
        (open || selected) && "bg-ivory/70",
        selected && "shadow-[inset_3px_0_0_0_var(--color-fern)] pl-4",
      )}
    >
      <div className="grid gap-5 md:grid-cols-[5.5rem_1fr] md:gap-8">
        <div className="flex items-start gap-4 md:block">
          <span className="folio text-[3.2rem] leading-none text-forest/45 transition-colors duration-400 group-hover:text-moss md:text-[3.6rem]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="label-sm mt-2 block text-taupe md:mt-3">
            {ep.date ?? "Date not listed"}
          </span>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Label tone="forest" className="text-moss">
              {ep.theme}
            </Label>
            {ep.duration && <span className="label-sm text-taupe">{ep.duration}</span>}
          </div>

          <h3 className="mt-2.5 max-w-3xl font-display text-[1.6rem] font-normal leading-[1.18] text-forest sm:text-[1.9rem]">
            {ep.title}
          </h3>

          <p className="mt-2.5 text-[0.95rem] text-charcoal/85">
            <span className="font-medium text-forest">{ep.guest}</span>
            {ep.role ? <span className="text-charcoal/60"> — {ep.role}</span> : null}
          </p>

          <p className="measure mt-4 text-[0.97rem] leading-[1.7] text-charcoal/75">
            {ep.description}
          </p>

          {/* expandable detail */}
          <div
            className="grid transition-[grid-template-rows] duration-500 ease-out"
            style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
          >
            <div className="overflow-hidden">
              <div className="mt-5 border-l-2 border-fern/50 pl-5">
                <Label className="text-taupe">In this episode</Label>
                {ep.bullets ? (
                  <ul className="mt-3 space-y-2.5">
                    {ep.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-[0.94rem] leading-relaxed text-charcoal/80"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 bg-fern" aria-hidden />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-[0.94rem] text-charcoal/70">
                    Full show notes are published on Jane's site.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Btn href={ep.href} variant="solid" size="md">
              Play episode
            </Btn>
            {onSelect && (
              <button
                type="button"
                onClick={onSelect}
                aria-pressed={selected}
                className={cx(
                  "label border px-5 py-3.5 transition-colors duration-300",
                  selected
                    ? "border-forest bg-forest text-oat"
                    : "border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-oat",
                )}
              >
                {selected ? "In the player" : "Open in player"}
              </button>
            )}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="label flex items-center gap-2 border border-forest/25 px-5 py-3.5 text-forest transition-colors duration-300 hover:border-forest hover:bg-forest hover:text-oat"
            >
              {open ? "Less detail" : "Episode detail"}
              <svg
                viewBox="0 0 12 12"
                aria-hidden
                className={cx("h-2.5 w-2.5 transition-transform duration-300", open && "rotate-180")}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M2 4.5L6 8.5l4-4" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ══ PLAYER ═══════════════════════════════════════════════════════════════
   Two honest states:
   • ep.audio exists  → a real <audio> element with working play/pause + scrub.
   • ep.audio is null → no file is embedded on this site, so the transport is
     replaced by direct links to the episode on Jane's podcast platforms.
   Nothing here pretends to play audio that isn't there.                     */

export function Player({ ep, index, total }: { ep: Episode; index: number; total: number }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(0);

  useEffect(() => {
    setPlaying(false);
    setT(0);
    setDur(0);
  }, [ep.id]);

  const pct = dur > 0 ? (t / dur) * 100 : 0;
  const fmt = (s: number) =>
    `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  if (!ep.audio) {
    return (
      <div className="border border-forest/20 bg-ivory p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-oat">
            <svg viewBox="0 0 12 12" className="h-3.5 w-3.5 translate-x-px" fill="currentColor">
              <path d="M2 1l8 5-8 5z" />
            </svg>
          </span>
          <div>
            <p className="label text-forest">No audio file is embedded here</p>
            <p className="mt-1 text-[0.85rem] text-charcoal/70">
              Episode {index + 1} of {total} · opens on your podcast app
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <Btn href="https://podcasts.apple.com/us/podcast/older-women-friends/id1655008259">
            Apple Podcasts
          </Btn>
          <Btn href="https://music.amazon.ca/podcasts/ed1adf41-95fa-4da6-976d-007cb8cdb29a/older-women-friends" variant="outline">
            Amazon Music
          </Btn>
          <Btn href={ep.href} variant="outline">
            Show notes
          </Btn>
        </div>

        <div className="mt-6 border-t border-forest/15 pt-5">
          <div className="flex items-center justify-between">
            <Label className="text-taupe">Duration</Label>
            <span className="font-display text-[1.3rem] text-forest tabular-nums">
              {ep.duration ?? "Not listed"}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-forest/20 bg-ivory p-6 sm:p-8">
      <audio
        ref={audioRef}
        src={ep.audio}
        preload="metadata"
        onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        onEnded={() => setPlaying(false)}
      />
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => {
            const a = audioRef.current;
            if (!a) return;
            if (playing) a.pause();
            else void a.play();
            setPlaying((v) => !v);
          }}
          aria-label={playing ? "Pause" : "Play"}
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest text-oat transition-transform duration-300 hover:scale-105"
        >
          {playing ? (
            <svg viewBox="0 0 12 12" className="h-4 w-4" fill="currentColor">
              <rect x="2" y="1.5" width="3" height="9" />
              <rect x="7" y="1.5" width="3" height="9" />
            </svg>
          ) : (
            <svg viewBox="0 0 12 12" className="h-4 w-4 translate-x-px" fill="currentColor">
              <path d="M2 1l8 5-8 5z" />
            </svg>
          )}
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-[1.2rem] text-forest">{ep.title}</p>
          <div className="mt-2 flex items-center gap-3">
            <span className="w-11 shrink-0 text-[0.76rem] tabular-nums text-taupe">{fmt(t)}</span>
            <input
              type="range"
              min={0}
              max={dur || 0}
              step={1}
              value={t}
              aria-label="Seek"
              onChange={(e) => {
                const v = Number(e.target.value);
                setT(v);
                if (audioRef.current) audioRef.current.currentTime = v;
              }}
              className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-forest/20 accent-[#354A3D]"
              style={{ background: `linear-gradient(to right,#354A3D ${pct}%,rgba(53,74,61,.2) ${pct}%)` }}
            />
            <span className="w-11 shrink-0 text-right text-[0.76rem] tabular-nums text-taupe">
              {fmt(dur)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══ BOOK ═════════════════════════════════════════════════════════════════ */

export function BookCover({ book, className }: { book: Book; className?: string }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      className={cx("relative select-none", className)}
      style={{ perspective: "1500px" }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <div
        className="relative h-full w-full transition-transform duration-700"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateY(${hover ? -8 : -22}deg) translateY(${hover ? -10 : 0}px)`,
          transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)",
          filter: "drop-shadow(14px 22px 26px rgba(53,74,61,0.28))",
        }}
      >
        {/* fore-edge pages */}
        <div
          aria-hidden
          className="absolute right-0 top-0 h-full"
          style={{
            width: "26px",
            transformOrigin: "right center",
            transform: "rotateY(90deg)",
            background:
              "repeating-linear-gradient(to right,#EFEADD 0 2px,#DCD6C6 2px 3px)",
          }}
        />
        {/* spine */}
        <div
          aria-hidden
          className="absolute left-0 top-0 h-full"
          style={{
            width: "26px",
            transformOrigin: "left center",
            transform: "rotateY(-90deg)",
            background: book.spine,
          }}
        />
        {/* front cover */}
        <div
          className="relative h-full w-full overflow-hidden"
          style={{
            background: book.tint,
            color: book.ink,
            transform: "translateZ(26px)",
            boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06)",
          }}
        >
          <div className="flex h-full flex-col justify-between p-[9%]">
            <div>
              <span
                className="label-sm block"
                style={{ color: book.ink, opacity: 0.6 }}
              >
                Jane Leder
              </span>
              <span
                aria-hidden
                className="mt-3 block h-px w-10"
                style={{ background: book.ink, opacity: 0.5 }}
              />
            </div>
            <div>
              <h4
                className="font-display font-light leading-[0.95]"
                style={{ fontSize: "clamp(1.4rem,2.2vw,2rem)", letterSpacing: "-0.02em" }}
              >
                {book.title}
              </h4>
              <p
                className="mt-2 font-display italic leading-snug"
                style={{ fontSize: "clamp(0.8rem,1.1vw,0.98rem)", opacity: 0.82 }}
              >
                {book.subtitle}
              </p>
            </div>
            <div>
              <span
                aria-hidden
                className="mb-3 block h-px w-full"
                style={{ background: book.ink, opacity: 0.35 }}
              />
              <span className="label-sm block" style={{ color: book.ink, opacity: 0.55 }}>
                {book.year}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BookCard({ book, index }: { book: Book; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <article
      id={book.id}
      className="group flex scroll-mt-32 flex-col"
    >
      <div className="relative mb-8 flex h-[320px] items-end justify-center sm:h-[360px]">
        <span
          aria-hidden
          className="folio absolute left-0 top-0 text-[6rem] text-sage/70 sm:text-[7rem]"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <BookCover book={book} className="h-[280px] w-[188px] sm:h-[318px] sm:w-[212px]" />
        <span
          aria-hidden
          className="absolute bottom-0 h-px w-[70%] bg-forest/20"
        />
      </div>

      <Label className="text-taupe">{book.publisher}</Label>
      <h3 className="mt-3 font-display text-[1.85rem] font-normal leading-[1.1] text-forest">
        {book.title}
      </h3>
      <p className="font-display text-[1.1rem] italic text-moss">{book.subtitle}</p>

      <div
        className="grid transition-[grid-template-rows] duration-500 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="pt-4 text-[0.95rem] leading-[1.72] text-charcoal/78">{book.blurb}</p>
          {book.note && (
            <p className="mt-3 border-l-2 border-fern/60 pl-4 font-display text-[1.05rem] italic leading-snug text-forest/85">
              {book.note}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {book.href ? (
          <Btn href={book.href} variant="solid">
            Discover This Book
          </Btn>
        ) : (
          <Btn to="/contact" variant="solid">
            Ask about this book
          </Btn>
        )}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="label border-b border-forest/40 pb-1 text-forest transition-colors hover:border-forest"
        >
          {open ? "Read less" : "Read more"}
        </button>
      </div>
    </article>
  );
}

/* ══ ARTICLE ══════════════════════════════════════════════════════════════ */

export function ArticleCard({
  a,
  layout = "stack",
}: {
  a: Article;
  layout?: "stack" | "wide";
}) {
  const readMin = Math.max(2, Math.round(a.excerpt.split(/\s+/).length / 6) + 3);
  if (layout === "wide") {
    return (
      <Link
        to={`/journal/${a.id}`}
        className="group grid gap-7 border-t border-forest/15 pt-8 md:grid-cols-[1fr_1.1fr] md:gap-10"
      >
        <div className="relative overflow-hidden">
          <SmartImg
            src={a.image}
            fallback={IMG.journalFeature}
            alt={a.title}
            className="aspect-[4/3] w-full"
            imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
          />
          <span className="absolute left-0 top-0 bg-oat px-3 py-1.5 label-sm text-forest">
            {a.topic}
          </span>
        </div>
        <div className="flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="label-sm text-taupe">{a.date}</span>
            <span className="label-sm text-taupe">· {readMin} min read</span>
          </div>
          <h3 className="mt-3 font-display text-[2rem] font-light leading-[1.08] text-forest transition-colors duration-300 group-hover:text-moss sm:text-[2.5rem]">
            {a.title}
          </h3>
          <p className="measure mt-4 text-[0.97rem] leading-[1.7] text-charcoal/75">{a.excerpt}</p>
          <span className="label mt-6 inline-flex items-center gap-2 text-forest">
            Read the article
            <span
              aria-hidden
              className="inline-block transition-transform duration-300 group-hover:translate-x-1.5"
            >
              →
            </span>
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/journal/${a.id}`}
      className="group flex h-full flex-col border-t border-forest/15 pt-6"
    >
      <div className="relative overflow-hidden">
        <SmartImg
          src={a.image}
          fallback={IMG.journalFeature}
          alt={a.title}
          className="aspect-[5/4] w-full"
          imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
        />
        <span className="absolute left-0 top-0 bg-oat px-3 py-1.5 label-sm text-forest">
          {a.topic}
        </span>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="label-sm text-taupe">{a.date}</span>
        <span className="label-sm text-taupe">· {readMin} min read</span>
      </div>
      <h3 className="mt-3 font-display text-[1.5rem] font-normal leading-[1.16] text-forest transition-colors duration-300 group-hover:text-moss">
        {a.title}
      </h3>
      <p className="mt-3 flex-1 text-[0.93rem] leading-[1.68] text-charcoal/72">{a.excerpt}</p>
      <span className="label mt-5 inline-flex items-center gap-2 text-forest">
        Read
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1.5">
          →
        </span>
      </span>
    </Link>
  );
}
