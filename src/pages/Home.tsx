import { useState } from "react";
import { InkLines, Link, Reveal } from "../lib/core";
import { Btn, Field, FormSuccess, Heading, Label, ParallaxImg, Section, SmartImg } from "../components/ui";
import { ArticleCard, BookCard, EpisodeCard } from "../components/blocks";
import {
  ARTICLES,
  BOOKS,
  CREATIVITY_QUOTE,
  EPISODES,
  HOME_INTRO,
  PHOTOS,
  PODCAST,
  SITE,
  TESTIMONIAL,
  THEMES,
} from "../data";
import { IMG } from "../assets/images";

/* ══ HERO ═══════════════════════════════════════════════════════════════ */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-oat">
      {/* registration marks */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-6 top-6 hidden h-4 w-4 border-l border-t border-forest/30 sm:block"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute right-6 top-6 hidden h-4 w-4 border-r border-t border-forest/30 sm:block"
      />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 pb-16 pt-14 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-14 lg:pb-24 lg:pt-20 xl:pl-32">
        {/* oversized pale folio bleeding off the margin */}
        <span
          aria-hidden
          className="folio pointer-events-none absolute -left-6 top-[34%] hidden select-none text-[13rem] leading-none text-sage/50 xl:block"
        >
          01
        </span>

        {/* ── type column ── */}
        <div className="flex flex-col justify-center lg:col-span-7 lg:pr-8">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-moss" aria-hidden />
              <Label className="text-moss">{SITE.tagline}</Label>
            </div>
          </Reveal>

          <InkLines
            className="mt-7 font-display text-display font-light leading-[0.95] tracking-[-0.03em] text-forest"
            lines={[
              <>Every Chapter of</>,
              <>Life Has a Story</>,
              <span className="italic text-moss">Worth Telling.</span>,
            ]}
          />

          <Reveal delay={0.45}>
            <p className="measure mt-8 text-[1.05rem] leading-[1.75] text-charcoal/80 sm:text-[1.12rem]">
              Writer. Author. Podcaster. Curious about life, the people we meet, and the stories
              that shape who we become.
            </p>
          </Reveal>

          <Reveal delay={0.55}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Btn to="/about" size="lg">
                Discover Jane's Story
              </Btn>
              <Btn to="/podcast" variant="outline" size="lg">
                Explore the Podcast
              </Btn>
            </div>
          </Reveal>

          <Reveal delay={0.65}>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-forest/15 pt-6">
              {[
                ["03", "Published books"],
                ["2022", "Podcasting since"],
                ["81", "Years young"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-[2rem] font-light leading-none text-forest tabular-nums">
                    {n}
                  </dt>
                  <dd className="label-sm mt-2 text-taupe">{l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* ── portrait column ── */}
        <div className="relative lg:col-span-5">
          <Reveal wipe delay={0.2} className="relative">
            <span
              aria-hidden
              className="absolute -left-3 -top-3 hidden h-24 w-24 border-l border-t border-fern/70 sm:block"
            />
            <ParallaxImg
              src={PHOTOS.outside.src}
              fallback={PHOTOS.outside.fallback}
              alt={PHOTOS.outside.alt}
              loading="eager"
              amount={30}
              className="aspect-[4/5] w-full lg:aspect-[5/6]"
              imgClassName="slow-zoom object-[50%_28%]"
            />
            <span
              aria-hidden
              className="absolute -bottom-3 -right-3 hidden h-24 w-24 border-b border-r border-fern/70 sm:block"
            />
            <p className="mt-4 text-right text-[0.74rem] italic text-taupe">
              {PHOTOS.outside.credit}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ══ THEME TICKER ════════════════════════════════════════════════════════ */
function ThemeTicker() {
  const items = [...THEMES, ...THEMES, ...THEMES, ...THEMES];
  return (
    <div className="marquee-wrap relative overflow-hidden border-y border-oat/15 bg-forest py-4">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="label text-oat/85">{t}</span>
            <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-fern" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ══ MEET JANE ═══════════════════════════════════════════════════════════ */
function MeetJane() {
  return (
    <Section folio="02" marker="Introduction" tone="oat" id="meet-jane" className="py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Reveal wipe>
            <div className="relative">
              <ParallaxImg
                src={PHOTOS.sweater.src}
                fallback={PHOTOS.sweater.fallback}
                alt={PHOTOS.sweater.alt}
                amount={24}
                className="aspect-[4/5] w-full"
                imgClassName="object-[50%_25%]"
              />
              <span
                aria-hidden
                className="absolute -bottom-5 -right-5 hidden h-32 w-32 border-b border-r border-fern sm:block"
              />
            </div>
            <p className="mt-5 text-[0.76rem] italic text-taupe">{PHOTOS.sweater.credit}</p>
          </Reveal>

          <Reveal delay={0.15}>
            <blockquote className="mt-10 border-l-2 border-fern pl-6">
              <p className="font-display text-[1.35rem] font-light italic leading-[1.4] text-forest">
                “{CREATIVITY_QUOTE}”
              </p>
            </blockquote>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:pl-6">
          <Heading
            eyebrow="Meet Jane Leder"
            title={
              <>
                A Life of Stories.{" "}
                <span className="italic text-moss">A Lifetime of Perspectives.</span>
              </>
            }
          />

          <Reveal delay={0.1}>
            <p className="measure mt-7 text-[1.04rem] leading-[1.8] text-charcoal/85">
              {HOME_INTRO}
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-8 grid gap-6 border-y border-forest/15 py-7 sm:grid-cols-2">
              <div>
                <Label className="text-taupe">The through-line</Label>
                <p className="mt-3 text-[0.96rem] leading-[1.7] text-charcoal/78">
                  Across every role — student, teacher, publicist, TV assistant producer, author,
                  blogger and podcast host — one subject never changes: how people shape one
                  another, and what we do with the years we're given.
                </p>
              </div>
              <div>
                <Label className="text-taupe">The recognition</Label>
                <p className="mt-3 text-[0.96rem] leading-[1.7] text-charcoal/78">
                  Award-winning author of{" "}
                  <em className="font-display text-[1.05rem] not-italic text-forest">
                    Dead Serious
                  </em>
                  ,{" "}
                  <em className="font-display text-[1.05rem] not-italic text-forest">
                    The Sibling Connection
                  </em>{" "}
                  and{" "}
                  <em className="font-display text-[1.05rem] not-italic text-forest">
                    Thanks For The Memories
                  </em>
                  . Member, American Society of Journalists and Authors.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn to="/about" size="lg">
                Read More About Jane
              </Btn>
              <Btn to="/books" variant="outline" size="lg">
                See the Books
              </Btn>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ══ FEATURED PODCAST ════════════════════════════════════════════════════ */
function FeaturedPodcast() {
  const featured = EPISODES.slice(0, 3);
  return (
    <Section
      folio="03"
      marker="The Podcast"
      tone="fern"
      id="podcast"
      className="grain relative overflow-hidden py-20 lg:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <Reveal wipe>
            <div className="relative mx-auto max-w-[380px] lg:max-w-none">
              <SmartImg
                src={IMG.podcastCover}
                alt={`${PODCAST.title} cover artwork`}
                className="aspect-square w-full bg-oat/30 shadow-[0_36px_70px_-40px_rgba(20,30,24,0.85)]"
              />
              <span
                aria-hidden
                className="absolute -left-4 -top-4 h-16 w-16 border-l border-t border-deep/50"
              />
            </div>
            <p className="mt-4 text-center text-[0.76rem] italic text-deep/75 lg:text-left">
              Cover artwork · {PODCAST.title}
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Heading
            eyebrow="Featured Podcast"
            tone="green"
            title={
              <>
                Older Women &amp; Friends:{" "}
                <span className="italic text-deep/80">Stories of Aging Well</span>
              </>
            }
            intro={PODCAST.intro}
          />

          <Reveal delay={0.16}>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {THEMES.map((t) => (
                <span
                  key={t}
                  className="label border border-deep/45 px-3.5 py-2 text-deep transition-colors duration-300 hover:border-deep hover:bg-deep hover:text-oat"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href={PODCAST.links.apple} variant="light" size="lg">
                Listen on Apple Podcasts
              </Btn>
              <Btn to="/podcast" variant="outlineOnGreen" size="lg">
                Browse All Episodes
              </Btn>
            </div>
          </Reveal>
        </div>
      </div>

      {/* featured episodes */}
      <div className="mt-16">
        <Reveal>
          <div className="flex items-end justify-between gap-6 border-b border-deep/30 pb-5">
            <h3 className="font-display text-[1.7rem] font-light text-deep sm:text-[2.1rem]">
              Latest episodes
            </h3>
            <Link
              to="/podcast"
              className="label shrink-0 border-b border-deep/40 pb-1 text-deep transition-colors hover:border-deep"
            >
              All {EPISODES.length} episodes →
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {featured.map((ep, i) => (
            <Reveal key={ep.id} delay={i * 0.08} className="h-full">
              <div className="h-full transition-transform duration-500 hover:-translate-y-1.5">
                <EpisodeCard ep={ep} index={i} variant="tile" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ══ BOOKS ═══════════════════════════════════════════════════════════════ */
function BooksSection() {
  return (
    <Section folio="04" marker="The Books" tone="ivory" id="books" className="py-20 lg:py-28">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <Heading
          eyebrow="Books by Jane Leder"
          title={
            <>
              Three books about the bonds that <span className="italic text-moss">make us</span>
            </>
          }
          className="max-w-2xl"
        />
        <Reveal delay={0.14}>
          <p className="measure-tight text-[0.98rem] leading-[1.72] text-charcoal/75 md:max-w-sm md:text-right">
            Suicide, siblings and the Second World War — three subjects Jane returned to until she
            understood what each of them was really about: how we love, and how we lose.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
        {BOOKS.map((b, i) => (
          <Reveal key={b.id} delay={i * 0.1} className="h-full">
            <BookCard book={b} index={i} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-forest/15 pt-8">
          <Btn to="/books" variant="outline">
            Visit the bookshelf
          </Btn>
          <p className="text-[0.9rem] text-charcoal/65">
            Available from all major online bookstores and at many brick-and-mortar bookshops.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}

/* ══ JOURNAL ═════════════════════════════════════════════════════════════ */
function JournalSection() {
  const [featured, ...rest] = ARTICLES;
  return (
    <Section folio="05" marker="Eighty & Me" tone="oat" id="journal" className="py-20 lg:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Heading
          eyebrow="Eighty & Me — the journal"
          title={
            <>
              Notes from the <span className="italic text-moss">third act</span>
            </>
          }
          className="max-w-2xl"
        />
        <Reveal delay={0.12}>
          <Btn to="/journal" variant="outline">
            All articles
          </Btn>
        </Reveal>
      </div>

      <div className="mt-12">
        <Reveal wipe>
          <ArticleCard a={featured} layout="wide" />
        </Reveal>
      </div>

      <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {rest.slice(0, 3).map((a, i) => (
          <Reveal key={a.id} delay={i * 0.08} className="h-full">
            <ArticleCard a={a} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ══ TESTIMONIAL ═════════════════════════════════════════════════════════ */
function Testimonial() {
  return (
    <Section folio="06" marker="In Her Words" tone="oat" rail={false} className="pb-6">
      <Reveal>
        <figure className="relative mx-auto max-w-4xl border-y border-forest/20 px-2 py-14 text-center sm:px-10">
          <span
            aria-hidden
            className="folio absolute -top-8 left-1/2 -translate-x-1/2 text-[7rem] text-sage/60 sm:text-[9rem]"
          >
            &ldquo;
          </span>
          <blockquote className="relative">
            <p className="font-display text-[1.5rem] font-light italic leading-[1.45] text-forest sm:text-[2rem]">
              {TESTIMONIAL.quote}
            </p>
          </blockquote>
          <figcaption className="mt-7">
            <span className="label block text-forest">{TESTIMONIAL.name}</span>
            <span className="label-sm mt-1.5 block text-taupe">{TESTIMONIAL.role}</span>
          </figcaption>
        </figure>
      </Reveal>
    </Section>
  );
}

/* ══ NEWSLETTER ══════════════════════════════════════════════════════════ */
function Newsletter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: { name?: string; email?: string } = {};
    if (name.trim().length < 2) next.name = "Please tell us what to call you.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()))
      next.email = "Please enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length === 0) setDone(true);
  };

  return (
    <Section
      folio="07"
      marker="Newsletter"
      tone="forest"
      id="newsletter"
      className="grain relative overflow-hidden py-20 lg:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Heading
            eyebrow="Community & Newsletter"
            tone="oat"
            title={
              <>
                Stay Connected. <span className="italic text-sage">Keep Discovering.</span>
              </>
            }
            intro="Join Jane's community for new podcast episodes, thoughtful writing, updates, and conversations about living with curiosity and purpose."
          />
          <Reveal delay={0.16}>
            <ul className="mt-9 space-y-3">
              {[
                "New episodes of Older Women & Friends, first",
                "Eighty & Me essays in your inbox",
                "Upcoming podcast guests and live conversations",
                "Space for your comments and reviews",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-[0.96rem] text-oat/80">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-sage" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:pl-6">
          <Reveal delay={0.1}>
            <div className="border border-oat/30 bg-oat p-7 shadow-[0_36px_70px_-50px_rgba(15,24,18,0.9)] sm:p-9">
              {done ? (
                <FormSuccess
                  title="Welcome to the community."
                  body={
                    <>
                      Thank you, {name.trim()}. This is a front-end demonstration, so nothing was
                      actually stored or sent — on the live site this form connects to Jane's
                      mailing list provider.{" "}
                      <a
                        href={`mailto:${SITE.email}`}
                        className="border-b border-forest/40 text-forest"
                      >
                        Prefer to email Jane directly?
                      </a>
                    </>
                  }
                  onReset={() => {
                    setDone(false);
                    setName("");
                    setEmail("");
                  }}
                  resetLabel="Sign up someone else"
                />
              ) : (
                <form onSubmit={submit} noValidate>
                  <Label className="text-forest">Join the mailing list</Label>
                  <p className="mt-3 text-[0.93rem] leading-relaxed text-charcoal/75">
                    Sign up to subscribe to the podcast, the Eighty &amp; Me blog, and news about
                    upcoming guests.
                  </p>
                  <div className="mt-7 space-y-1">
                    <Field
                      label="Name"
                      name="name"
                      value={name}
                      error={errors.name}
                      required
                      autoComplete="given-name"
                      placeholder="Your name"
                      onChange={(v) => {
                        setName(v);
                        if (errors.name) setErrors((e) => ({ ...e, name: undefined }));
                      }}
                    />
                    <Field
                      label="Email address"
                      name="email"
                      type="email"
                      value={email}
                      error={errors.email}
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      onChange={(v) => {
                        setEmail(v);
                        if (errors.email) setErrors((e) => ({ ...e, email: undefined }));
                      }}
                    />
                  </div>
                  <Btn type="submit" size="lg" className="mt-3 w-full sm:w-auto">
                    Join the Community
                  </Btn>
                  <p className="mt-5 text-[0.78rem] leading-relaxed text-taupe">
                    Front-end demonstration — your details are not stored or emailed anywhere.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <ThemeTicker />
      <MeetJane />
      <FeaturedPodcast />
      <BooksSection />
      <JournalSection />
      <Testimonial />
      <Newsletter />
    </>
  );
}
