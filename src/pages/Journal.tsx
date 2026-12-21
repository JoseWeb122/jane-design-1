import { useMemo, useState } from "react";
import { Link, Reveal } from "../lib/core";
import { Btn, Label, Section } from "../components/ui";
import { ArticleCard } from "../components/blocks";
import { ARTICLES, SITE, TOPICS } from "../data";
import { IMG } from "../assets/images";

/* ══ READING VIEW ════════════════════════════════════════════════════════ */
export function ArticleView({ id }: { id: string }) {
  const a = ARTICLES.find((x) => x.id === id);
  const [copied, setCopied] = useState(false);
  const [imgOk, setImgOk] = useState(true);

  if (!a) {
    return (
      <Section folio="00" marker="Not found" tone="oat" className="py-28">
        <span className="folio text-[6rem] text-sage">404</span>
        <h1 className="mt-4 font-display text-h2 text-forest">
          That article isn't in this issue.
        </h1>
        <p className="measure mt-5 text-charcoal/75">
          The Eighty &amp; Me archive lives on janeleder.net. Try the index instead.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Btn to="/journal">Back to Eighty &amp; Me</Btn>
          <Btn href="https://janeleder.net/eighty-and-me/" variant="outline">
            Full archive ↗
          </Btn>
        </div>
      </Section>
    );
  }

  const url = a.href;
  const share = {
    x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(a.title)}&url=${encodeURIComponent(url)}`,
    fb: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    li: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    mail: `mailto:?subject=${encodeURIComponent(a.title)}&body=${encodeURIComponent(url)}`,
  };

  const shareBtn =
    "flex h-11 w-11 items-center justify-center border border-forest/25 text-forest transition-colors duration-300 hover:border-forest hover:bg-forest hover:text-oat";

  return (
    <>
      <Section folio="01" marker="Eighty & Me" tone="oat" className="pb-10 pt-12 lg:pt-16">
        <Link
          to="/journal"
          className="label inline-flex items-center gap-2 text-taupe transition-colors hover:text-forest"
        >
          ← All articles
        </Link>

        <div className="mt-9 max-w-4xl">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Label className="text-moss">{a.topic}</Label>
            <span className="label-sm text-taupe">{a.date}</span>
          </div>
          <h1 className="mt-5 font-display text-h1 font-light leading-[1.02] tracking-[-0.03em] text-forest">
            {a.title}
          </h1>
          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.9rem] text-charcoal/65">
            <span className="text-forest">By Jane Leder</span>
            <span aria-hidden>·</span>
            <span>Aging Well Advocate for Older Women</span>
          </p>
        </div>
      </Section>

      <Section folio="02" marker="The Feature" tone="oat" className="pb-6">
        <Reveal wipe>
          <div className="relative overflow-hidden bg-sage/35">
            {imgOk ? (
              <img
                src={a.image}
                alt={a.title}
                onError={() => setImgOk(false)}
                className="aspect-[16/9] w-full object-cover"
              />
            ) : (
              <img
                src={IMG.journalFeature}
                alt=""
                className="aspect-[16/9] w-full object-cover"
              />
            )}
          </div>
        </Reveal>
      </Section>

      <Section folio="03" marker="Read" tone="oat" className="py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-display text-[1.5rem] font-light leading-[1.5] text-forest sm:text-[1.85rem]">
              {a.excerpt.replace(/…$/, "")}…
            </p>

            <div className="mt-9 space-y-6 text-[1.04rem] leading-[1.85] text-charcoal/85">
              <p>
                This is the opening of Jane's essay for{" "}
                <em className="font-display text-[1.12rem] italic text-forest">Eighty &amp; Me</em>,
                her journal about the joys, challenges and issues most important to women in their
                later decades — though younger readers are always welcome too.
              </p>
              <p>
                The complete piece continues on Jane's site, where it first appeared alongside the
                rest of the archive.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3 border-y border-forest/15 py-7">
              <Btn href={a.href} size="lg">
                Continue reading on janeleder.net
              </Btn>
              <Btn href={share.x} variant="outline">
                Share on X
              </Btn>
            </div>

            <div className="mt-8">
              <Label className="text-taupe">Share this article</Label>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a href={share.fb} target="_blank" rel="noreferrer noopener" className={shareBtn} aria-label="Share on Facebook">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H16.7V3.6c-.3-.04-1.3-.13-2.46-.13-2.44 0-4.11 1.49-4.11 4.22V9.9H7.4V13h2.73v8h3.37z" />
                  </svg>
                </a>
                <a href={share.x} target="_blank" rel="noreferrer noopener" className={shareBtn} aria-label="Share on X">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                    <path d="M17.5 3h3l-6.6 7.5L21.8 21h-6l-4.7-6.1L5.6 21h-3l7-8-6.7-10h6.2l4.2 5.6L17.5 3z" />
                  </svg>
                </a>
                <a href={share.li} target="_blank" rel="noreferrer noopener" className={shareBtn} aria-label="Share on LinkedIn">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d="M6.94 8.5H4V20h2.94V8.5zM5.47 4a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zM20 13.6c0-3.2-1.7-4.7-4-4.7-1.85 0-2.68 1.02-3.14 1.73V8.5H9.9V20h2.96v-6.2c0-.33.02-.66.12-.9.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1 1.85 2.47V20H20v-6.4z" />
                  </svg>
                </a>
                <a href={share.mail} className={shareBtn} aria-label="Share by email">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <rect x="3" y="5" width="18" height="14" />
                    <path d="M3 6.5l9 6 9-6" />
                  </svg>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard?.writeText(url);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2200);
                  }}
                  className="label border border-forest/25 px-4 py-3 text-forest transition-colors hover:border-forest hover:bg-forest hover:text-oat"
                >
                  {copied ? "Link copied ✓" : "Copy link"}
                </button>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:pl-8">
            <div className="border-t border-forest/20 pt-6 lg:sticky lg:top-32">
              <Label className="text-taupe">More from Eighty &amp; Me</Label>
              <ul className="mt-5 space-y-5">
                {ARTICLES.filter((x) => x.id !== a.id)
                  .slice(0, 4)
                  .map((x) => (
                    <li key={x.id} className="border-b border-forest/12 pb-5">
                      <Link to={`/journal/${x.id}`} className="group block">
                        <span className="label-sm text-taupe">{x.date}</span>
                        <span className="mt-1.5 block font-display text-[1.18rem] leading-snug text-forest transition-colors group-hover:text-moss">
                          {x.title}
                        </span>
                      </Link>
                    </li>
                  ))}
              </ul>
              <div className="mt-7">
                <Btn href="https://janeleder.net/eighty-and-me/" variant="outline">
                  The full archive ↗
                </Btn>
              </div>
              <p className="mt-6 text-[0.8rem] leading-relaxed text-taupe">
                Jane's writing also appears at {SITE.email && "janeleder.net"} — for permissions or
                syndication, <a className="border-b border-forest/40 text-forest" href={`mailto:${SITE.email}`}>email Jane</a>.
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}

/* ══ INDEX ═══════════════════════════════════════════════════════════════ */
export default function Journal() {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("All");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      if (topic !== "All" && a.topic !== topic) return false;
      if (!s) return true;
      return (
        a.title.toLowerCase().includes(s) ||
        a.excerpt.toLowerCase().includes(s) ||
        a.topic.toLowerCase().includes(s)
      );
    });
  }, [q, topic]);

  const [featured, ...rest] = list;

  return (
    <>
      <Section folio="01" marker="Eighty & Me" tone="oat" className="pb-12 pt-14 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-moss" aria-hidden />
                <Label className="text-moss">The personal journal · formerly Seventy &amp; Me</Label>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="mt-7 font-display text-h1 font-light leading-[0.98] tracking-[-0.03em] text-forest">
                Eighty <span className="italic text-moss">&amp;</span> Me
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="measure mt-7 text-[1.05rem] leading-[1.8] text-charcoal/82">
                Essays on rightsizing, memory, grandchildren, sleep, aging sideways and the
                peculiar business of still becoming. A blog for women 70+ — and everyone curious
                about what comes next.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-16">
            <Reveal delay={0.18}>
              <div className="border border-forest/20 bg-ivory p-7">
                <Label className="text-taupe">A note from Jane</Label>
                <p className="mt-4 font-display text-[1.28rem] font-light italic leading-[1.5] text-forest">
                  “Words are what keep me alive and thriving. So, how about I string a few
                  sentences together and see if there are a few aha moments?”
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section
        folio="02"
        marker="The Archive"
        tone="ivory"
        className="border-t border-forest/12 py-12 lg:py-16"
      >
        {/* search + filters */}
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="w-full lg:max-w-sm">
            <label htmlFor="art-search" className="label-sm block text-taupe">
              Search articles
            </label>
            <div className="mt-1 flex items-center gap-3 border-b border-forest/30 pb-2 focus-within:border-forest">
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
                id="art-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Title, topic or phrase…"
                className="w-full bg-transparent text-[0.95rem] text-charcoal placeholder:text-taupe/75 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="label-sm block text-taupe">Filter by topic</span>
            <div className="mt-3 flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  aria-pressed={topic === t}
                  className={
                    "label border px-3.5 py-2 transition-all duration-300 " +
                    (topic === t
                      ? "border-forest bg-forest text-oat"
                      : "border-forest/25 text-charcoal/75 hover:border-forest hover:text-forest")
                  }
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="mt-12 border border-dashed border-forest/30 px-6 py-16 text-center">
            <span className="folio text-[4rem] text-sage">00</span>
            <h2 className="mt-4 font-display text-[1.7rem] text-forest">
              Nothing in the archive matches that.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[0.95rem] text-charcoal/70">
              Try “rightsizing”, “grandparent”, “sleep” — or clear the filters to see all{" "}
              {ARTICLES.length} pieces.
            </p>
            <div className="mt-6 flex justify-center">
              <Btn
                variant="outline"
                onClick={() => {
                  setQ("");
                  setTopic("All");
                }}
              >
                Clear filters
              </Btn>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-12">
              <Reveal wipe>
                <ArticleCard a={featured} layout="wide" />
              </Reveal>
            </div>
            {rest.length > 0 && (
              <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((a, i) => (
                  <Reveal key={a.id} delay={i * 0.07} className="h-full">
                    <ArticleCard a={a} />
                  </Reveal>
                ))}
              </div>
            )}
          </>
        )}

        <div className="mt-16 flex flex-col items-start gap-5 border-t border-forest/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.92rem] text-charcoal/70">
            Showing {list.length} of {ARTICLES.length} articles from the archive.
          </p>
          <Btn href="https://janeleder.net/eighty-and-me/" variant="outline">
            Visit the original archive ↗
          </Btn>
        </div>
      </Section>

      <Section folio="03" marker="Newsletter" tone="fern" className="grain relative overflow-hidden py-16 lg:py-20">
        <div className="flex flex-col items-start gap-7 md:flex-row md:items-center md:justify-between">
          <div>
            <Label tone="deep">Eighty &amp; Me</Label>
            <h2 className="mt-4 max-w-2xl font-display text-[2rem] font-light leading-[1.1] text-deep sm:text-[2.6rem]">
              New essays land in your inbox before they land anywhere else.
            </h2>
          </div>
          <Btn to="/#newsletter" variant="light" className="shrink-0">
            Join the Community
          </Btn>
        </div>
      </Section>
    </>
  );
}
