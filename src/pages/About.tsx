import type { ReactElement } from "react";
import { Reveal } from "../lib/core";
import { Btn, Label, Section, SmartImg } from "../components/ui";
import {
  ABOUT_BODY,
  BACKSTORY,
  CREATIVITY_QUOTE,
  FUN_FACTS,
  PHOTOS,
  PODCAST,
  TESTIMONIAL,
  TIMELINE,
} from "../data";

const ICONS: Record<string, ReactElement> = {
  sports: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M4 12h16M12 4v16M6.5 6.5c3.5 3 7.5 3 11 0M6.5 17.5c3.5-3 7.5-3 11 0" />
    </>
  ),
  icecream: (
    <>
      <path d="M7 10a5 5 0 0110 0z" />
      <path d="M7.5 10.5L12 21l4.5-10.5" />
    </>
  ),
  ticket: (
    <>
      <path d="M3 8a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 000-4z" />
      <path d="M9 6v12" strokeDasharray="2 2" />
    </>
  ),
  dance: (
    <>
      <circle cx="14" cy="5" r="2" />
      <path d="M14 8l-4 4 2 4-3 5M10 12l-5 2M12 16l5-1" />
    </>
  ),
  swiss: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="1" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  gold: (
    <>
      <circle cx="12" cy="13" r="6" />
      <path d="M9 4h6M12 4v3" />
      <path d="M4 20L20 4" />
    </>
  ),
};

export default function About() {
  return (
    <>
      {/* ── portrait + opening ── */}
      <Section folio="01" marker="About Jane" tone="oat" className="pb-16 pt-14 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-moss" aria-hidden />
                <Label className="text-moss">Aging Well Advocate for Older Women</Label>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="mt-7 font-display text-h1 font-light leading-[0.98] tracking-[-0.03em] text-forest">
                About <span className="italic text-moss">Jane</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="measure mt-8 text-[1.08rem] leading-[1.8] text-charcoal/85">
                {ABOUT_BODY[0]}
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Btn to="/podcast" size="lg">
                  Explore the Podcast
                </Btn>
                <Btn to="/books" variant="outline" size="lg">
                  Explore the Books
                </Btn>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal wipe delay={0.1}>
              <div className="relative">
                <SmartImg
                  src={PHOTOS.hat.src}
                  fallback={PHOTOS.hat.fallback}
                  alt={PHOTOS.hat.alt}
                  loading="eager"
                  className="aspect-[4/5] w-full bg-sage/40"
                  imgClassName="object-[50%_30%]"
                />
                <span
                  aria-hidden
                  className="absolute -bottom-5 -left-5 hidden h-28 w-28 border-b border-l border-fern sm:block"
                />
              </div>
              <p className="mt-5 text-[0.76rem] italic text-taupe">{PHOTOS.hat.credit}</p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ── pull quote ── */}
      <Section folio="02" marker="In Her Words" tone="forest" className="grain relative overflow-hidden py-16 lg:py-24">
        <Reveal>
          <figure className="mx-auto max-w-4xl text-center">
            <span aria-hidden className="folio block text-[6rem] leading-none text-oat/25">
              &ldquo;
            </span>
            <blockquote className="-mt-6">
              <p className="font-display text-[1.6rem] font-light italic leading-[1.42] text-oat sm:text-[2.35rem]">
                {CREATIVITY_QUOTE}
              </p>
            </blockquote>
            <figcaption className="mt-8">
              <span className="label block text-sage">Jane Leder</span>
              <span className="label-sm mt-2 block text-oat/55">
                Host &amp; producer, Older Women &amp; Friends
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </Section>

      {/* ── biography ── */}
      <Section folio="03" marker="Biography" tone="ivory" className="py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="lg:sticky lg:top-32">
                <Label className="text-taupe">The work</Label>
                <h2 className="mt-5 font-display text-[2rem] font-light leading-[1.08] text-forest sm:text-[2.5rem]">
                  Author, blogger, podcaster
                </h2>
                <p className="mt-5 text-[0.97rem] leading-[1.72] text-charcoal/75">
                  Freelance journalist and author since April 1981, with a focus on the
                  complexities of relationships big and small. Member of the American Society of
                  Journalists and Authors. Based in Evanston, Illinois.
                </p>
                <div className="mt-7">
                  <Btn href="https://janeleder.net/about-jane/" variant="outline">
                    Original biography ↗
                  </Btn>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            {ABOUT_BODY.slice(1).map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className="mb-7 text-[1.04rem] leading-[1.85] text-charcoal/85">{p}</p>
              </Reveal>
            ))}

            <Reveal delay={0.1}>
              <div className="mt-6 border-y border-forest/15 py-7">
                <Label className="text-taupe">Behind the blogger</Label>
                <div className="mt-4 space-y-4">
                  {BACKSTORY.map((p, i) => (
                    <p key={i} className="text-[1.02rem] leading-[1.8] text-charcoal/82">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ── timeline ── */}
      <Section folio="04" marker="Chapters" tone="oat" className="py-16 lg:py-24">
        <Reveal>
          <Label className="text-taupe">A life in chapters</Label>
          <h2 className="mt-5 max-w-3xl font-display text-h2 font-light leading-[1.04] text-forest">
            The chapters that made <span className="italic text-moss">a life of stories</span>
          </h2>
        </Reveal>

        <ol className="mt-14">
          {TIMELINE.map((t, i) => (
            <Reveal
              as="li"
              key={t.folio}
              delay={i * 0.05}
              className="group grid gap-5 border-t border-forest/15 py-9 md:grid-cols-[7rem_1fr] md:gap-10"
            >
                <div className="flex items-baseline gap-4 md:block">
                  <span className="folio text-[3.4rem] leading-none text-forest/45 transition-colors duration-500 group-hover:text-moss md:text-[4.2rem]">
                    {t.folio}
                  </span>
                  <span className="label-sm mt-3 block text-taupe">{t.era}</span>
                </div>
                <div>
                  <h3 className="max-w-3xl font-display text-[1.6rem] font-normal leading-[1.2] text-forest sm:text-[2rem]">
                    {t.title}
                  </h3>
                  <p className="measure mt-4 text-[1rem] leading-[1.78] text-charcoal/78">{t.body}</p>
                </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* ── facts ── */}
      <Section folio="05" marker="Off the Record" tone="ivory" className="py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <Label className="text-taupe">Things you don't need to know</Label>
              <h2 className="mt-5 font-display text-[1.9rem] font-light leading-[1.1] text-forest sm:text-[2.3rem]">
                …but Jane is going to tell you, anyway
              </h2>
              <div className="mt-7">
                <SmartImg
                  src={PHOTOS.sweater.src}
                  fallback={PHOTOS.sweater.fallback}
                  alt={PHOTOS.sweater.alt}
                  className="aspect-[5/4] w-full bg-sage/30"
                  imgClassName="object-[50%_25%]"
                />
              </div>
            </Reveal>
          </div>

          <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-8">
            {FUN_FACTS.map((f, i) => (
              <Reveal key={f.text} delay={i * 0.05}>
                <li className="flex items-start gap-4 border-b border-forest/15 py-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-moss/60 text-moss">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      {ICONS[f.icon]}
                    </svg>
                  </span>
                  <span className="text-[1rem] leading-[1.6] text-charcoal/85">{f.text}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── testimonial + CTA ── */}
      <Section folio="06" marker="In Her Words" tone="oat" className="py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <Label className="text-taupe">From a listener</Label>
              <blockquote className="mt-6 border-l-2 border-fern pl-7">
                <p className="font-display text-[1.45rem] font-light italic leading-[1.5] text-forest sm:text-[1.85rem]">
                  “{TESTIMONIAL.quote}”
                </p>
                <footer className="mt-6">
                  <span className="label block text-forest">{TESTIMONIAL.name}</span>
                  <span className="label-sm mt-1.5 block text-taupe">{TESTIMONIAL.role}</span>
                </footer>
              </blockquote>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="border border-forest/20 bg-ivory p-8">
                <Label className="text-moss">Where to next</Label>
                <h3 className="mt-4 font-display text-[1.75rem] font-light leading-[1.15] text-forest">
                  {PODCAST.subtitle}
                </h3>
                <p className="mt-4 text-[0.97rem] leading-[1.7] text-charcoal/78">
                  {PODCAST.intro}
                </p>
                <div className="mt-7 flex flex-col gap-3">
                  <Btn to="/podcast" size="lg">
                    Listen to the Podcast
                  </Btn>
                  <Btn to="/books" variant="outline" size="lg">
                    See the Books
                  </Btn>
                  <Btn to="/contact" variant="outline" size="lg">
                    Get in Touch
                  </Btn>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
