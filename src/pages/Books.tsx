import { Reveal } from "../lib/core";
import { Btn, Heading, Label, Section } from "../components/ui";
import { BookCover } from "../components/blocks";
import { BOOKS } from "../data";

function BookRow({ book, i }: { book: (typeof BOOKS)[number]; i: number }) {
  const flip = i % 2 === 1;
  return (
    <Reveal
      wipe
      className="grid items-center gap-10 border-t border-forest/15 py-14 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-16"
    >
      <div
        className={
          "relative lg:col-span-5 " + (flip ? "lg:order-2 lg:col-start-8" : "lg:order-1")
        }
      >
        <span
          aria-hidden
          className="folio absolute -top-6 left-0 text-[6rem] text-sage/70 sm:text-[7.5rem]"
        >
          {String(i + 1).padStart(2, "0")}
        </span>
        <div className="relative flex justify-center pt-8 lg:justify-start">
          <BookCover book={book} className="h-[340px] w-[226px] sm:h-[400px] sm:w-[266px]" />
        </div>
        <span aria-hidden className="absolute bottom-[-18px] left-0 h-px w-full bg-forest/15" />
      </div>

      <div
        className={
          "lg:row-start-1 lg:col-span-7 " + (flip ? "lg:col-start-1" : "lg:col-start-6")
        }
      >
        <Label className="text-taupe">{book.publisher}</Label>
        <h2 className="mt-4 font-display text-[2.2rem] font-light leading-[1.04] text-forest sm:text-[3rem]">
          {book.title}
        </h2>
        <p className="mt-2 font-display text-[1.3rem] font-light italic text-moss">
          {book.subtitle}
        </p>
        <p className="measure mt-7 text-[1.02rem] leading-[1.78] text-charcoal/82">{book.blurb}</p>
        {book.note && (
          <p className="mt-6 border-l-2 border-fern/60 pl-5 font-display text-[1.2rem] font-light italic leading-snug text-forest/85">
            {book.note}
          </p>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {book.href ? (
            <Btn href={book.href} size="lg">
              Discover This Book
            </Btn>
          ) : (
            <Btn to="/contact" size="lg">
              Ask Jane about this book
            </Btn>
          )}
          <a
            href="#bibliography"
            className="label border-b border-forest/40 pb-1 text-forest transition-colors hover:border-forest"
          >
            Publication history
          </a>
        </div>
      </div>
    </Reveal>
  );
}

export default function Books() {
  return (
    <>
      <Section folio="01" marker="The Books" tone="oat" className="pb-14 pt-14 lg:pb-16 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-moss" aria-hidden />
                <Label className="text-moss">Published works · 1987 — 2018</Label>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="mt-7 font-display text-h1 font-light leading-[0.98] tracking-[-0.03em] text-forest">
                The bookshelf of a{" "}
                <span className="italic text-moss">lifelong writer</span>
              </h1>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-16">
            <Reveal delay={0.14}>
              <p className="text-[1.02rem] leading-[1.78] text-charcoal/80">
                Three books, three very different subjects — a brother's suicide, the sibling
                relationships that outlast everything, and the love affairs that reshaped a
                generation during the Second World War. Each one began with a question Jane needed
                answered.
              </p>
              <p className="mt-5 text-[0.94rem] leading-[1.7] text-charcoal/68">
                All three are available from every major online bookstore, and — yes — at many
                brick-and-mortar bookshops too.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section folio="02" marker="In Detail" tone="ivory" className="py-16 lg:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Heading
            eyebrow="The showcase"
            title={
              <>
                Three books, <span className="italic text-moss">in detail</span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <p className="max-w-xs text-[0.92rem] leading-[1.7] text-charcoal/70 md:text-right">
              Hover a cover to turn it toward the light. Use “Read more” for the full note on each
              title.
            </p>
          </Reveal>
        </div>

        <div className="mt-14">
          {BOOKS.map((b, i) => (
            <BookRow key={b.id} book={b} i={i} />
          ))}
        </div>
      </Section>

      {/* bibliography table */}
      <Section
        folio="03"
        marker="Bibliography"
        tone="oat"
        id="bibliography"
        className="py-16 lg:py-24"
      >
        <Heading
          eyebrow="Publication history"
          title={
            <>
              Bibliography & <span className="italic text-moss">editions</span>
            </>
          }
        />
        <Reveal delay={0.1}>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">Bibliography of Jane Leder's published books</caption>
              <thead>
                <tr className="border-b border-forest/30">
                  {["Title", "Original publisher", "Year", "Later editions"].map((h) => (
                    <th key={h} scope="col" className="label-sm py-4 pr-6 text-taupe">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    "Dead Serious: Breaking the Cycle of Teen Suicide",
                    "Atheneum",
                    "1987",
                    "Bublish, Inc., 2018 (2nd edition, revised subtitle)",
                  ],
                  [
                    "Brothers & Sisters: How They Shape Our Lives",
                    "St. Martin's Press",
                    "1991",
                    "Ballantine Books, 1994 · The Sibling Connection, 2015",
                  ],
                  [
                    "Thanks For The Memories: Love, Sex, and World War II",
                    "Praeger Publishers",
                    "2006",
                    "Potomac Books, Inc., 2009",
                  ],
                ].map((row) => (
                  <tr
                    key={row[0]}
                    className="border-b border-forest/12 align-top transition-colors duration-300 hover:bg-ivory"
                  >
                    <td className="py-5 pr-6 font-display text-[1.18rem] leading-snug text-forest">
                      {row[0]}
                    </td>
                    <td className="py-5 pr-6 text-[0.93rem] text-charcoal/75">{row[1]}</td>
                    <td className="py-5 pr-6 text-[0.93rem] tabular-nums text-charcoal/75">
                      {row[2]}
                    </td>
                    <td className="py-5 pr-2 text-[0.93rem] leading-relaxed text-charcoal/75">
                      {row[3]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-12 grid gap-6 border-t border-forest/15 pt-10 sm:grid-cols-3">
            <div>
              <Label className="text-taupe">Recognition</Label>
              <p className="mt-3 text-[0.95rem] leading-[1.7] text-charcoal/78">
                “YSAD Best Book for Young Adults” for the first edition of{" "}
                <span className="text-forest">Dead Serious</span>; #1 on Amazon's Best Sellers List
                in Teen &amp; Young Adult Nonfiction on Suicide Social Issues for the second.
              </p>
            </div>
            <div>
              <Label className="text-taupe">In libraries</Label>
              <p className="mt-3 text-[0.95rem] leading-[1.7] text-charcoal/78">
                The second edition of <span className="text-forest">Dead Serious</span> is
                available online and in hundreds of libraries across the country.
              </p>
            </div>
            <div>
              <Label className="text-taupe">Also by Jane</Label>
              <p className="mt-3 text-[0.95rem] leading-[1.7] text-charcoal/78">
                Feature articles, videos and a radio documentary on relationships big and small —
                from a camp wife during WWII to women and addiction.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-12 flex flex-wrap gap-3">
            <Btn to="/contact" size="lg">
              Get in touch about a book
            </Btn>
            <Btn to="/journal" variant="outline" size="lg">
              Read Eighty &amp; Me
            </Btn>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
