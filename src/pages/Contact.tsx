import { useState } from "react";
import { Reveal } from "../lib/core";
import { Btn, Field, FormSuccess, Label, Section } from "../components/ui";
import { PODCAST, SITE, SOCIAL } from "../data";

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

export default function Contact() {
  const [v, setV] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [touched, setTouched] = useState(false);

  const set = (k: keyof typeof v) => (val: string) => {
    setV((s) => ({ ...s, [k]: val }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (v.name.trim().length < 2) e.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
      e.email = "Please enter a valid email address.";
    if (v.subject.trim().length < 3) e.subject = "Please add a short subject.";
    if (v.message.trim().length < 15)
      e.message = `A little more detail, please — at least 15 characters (${v.message.trim().length} so far).`;
    return e;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    setTouched(true);
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) setSent(true);
  };

  const reset = () => {
    setSent(false);
    setTouched(false);
    setV({ name: "", email: "", subject: "", message: "" });
    setErrors({});
  };

  return (
    <>
      <Section folio="01" marker="Contact" tone="oat" className="pb-14 pt-14 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-moss" aria-hidden />
                <Label className="text-moss">Evanston, Illinois</Label>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="mt-7 font-display text-h1 font-light leading-[0.98] tracking-[-0.03em] text-forest">
                Let's Start a <span className="italic text-moss">Conversation.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="measure mt-7 text-[1.05rem] leading-[1.8] text-charcoal/82">
                Some of my friends tell me that I talk too much — they suggest the “25 Words or
                Less” mantra. But words are what keep me alive and thriving. So: write to me. I
                read every message, whether it's about the podcast, a book, a speaking request, or
                a story you simply wanted to share.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 space-y-6 border-t border-forest/15 pt-8">
                <div>
                  <Label className="text-taupe">Direct email</Label>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mt-2 block font-display text-[1.5rem] text-forest underline decoration-moss/70 underline-offset-4 transition-colors hover:text-moss"
                  >
                    {SITE.email}
                  </a>
                </div>
                <div>
                  <Label className="text-taupe">Listen</Label>
                  <a
                    href={PODCAST.links.apple}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-2 block text-[0.97rem] text-charcoal/80 transition-colors hover:text-forest"
                  >
                    Older Women &amp; Friends on Apple Podcasts ↗
                  </a>
                </div>
                <div>
                  <Label className="text-taupe">Find Jane</Label>
                  <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                    {SOCIAL.map((s) => (
                      <li key={s.label}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="label text-forest transition-colors hover:text-moss"
                        >
                          {s.label} <span aria-hidden>↗</span>
                        </a>
                        <span className="label-sm mt-0.5 block text-taupe">{s.handle}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="border border-forest/20 bg-ivory p-7 sm:p-10">
                {sent ? (
                  <FormSuccess
                    title="Thank you — your message is ready to send."
                    body={
                      <>
                        This is a front-end demonstration, so nothing was transmitted. On the live
                        site your note goes straight to Jane's inbox. In the meantime you can
                        reach her at{" "}
                        <a
                          href={`mailto:${SITE.email}`}
                          className="border-b border-forest/40 text-forest"
                        >
                          {SITE.email}
                        </a>
                        .
                      </>
                    }
                    onReset={reset}
                    resetLabel="Write another message"
                  />
                ) : (
                  <form onSubmit={submit} noValidate>
                    <div className="flex items-center justify-between gap-4">
                      <Label className="text-forest">Send a message</Label>
                      <span className="label-sm text-taupe">All fields required</span>
                    </div>

                    <div className="mt-7 grid gap-x-8 sm:grid-cols-2">
                      <Field
                        label="Name"
                        name="name"
                        value={v.name}
                        onChange={set("name")}
                        error={errors.name}
                        required
                        autoComplete="name"
                        placeholder="Your name"
                      />
                      <Field
                        label="Email address"
                        name="email"
                        type="email"
                        value={v.email}
                        onChange={set("email")}
                        error={errors.email}
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                      />
                    </div>

                    <Field
                      label="Subject"
                      name="subject"
                      value={v.subject}
                      onChange={set("subject")}
                      error={errors.subject}
                      required
                      placeholder="Podcast guest idea, book question, speaking request…"
                    />

                    <Field
                      label="Message"
                      name="message"
                      as="textarea"
                      value={v.message}
                      onChange={set("message")}
                      error={errors.message}
                      required
                      placeholder="Tell Jane what's on your mind…"
                    />

                    <div className="mt-3 flex flex-wrap items-center gap-5">
                      <Btn type="submit" size="lg">
                        Send Message
                      </Btn>
                      <p className="text-[0.79rem] text-taupe">
                        Front-end demonstration — nothing is stored or sent.
                      </p>
                    </div>

                    {touched && Object.keys(errors).length > 0 && (
                      <p role="alert" className="mt-4 text-[0.84rem] text-[#8E4634]">
                        Please review the highlighted fields above.
                      </p>
                    )}
                  </form>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {[
                  ["Podcast", "Guest pitches and episode ideas"],
                  ["Books", "Readings, signings and permissions"],
                  ["Speaking", "Panels, interviews and workshops"],
                ].map(([t, d]) => (
                  <div key={t} className="border-t border-forest/20 pt-4">
                    <span className="label block text-forest">{t}</span>
                    <span className="mt-2 block text-[0.9rem] leading-snug text-charcoal/70">
                      {d}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section
        folio="02"
        marker="Newsletter"
        tone="fern"
        className="grain relative overflow-hidden py-16 lg:py-20"
      >
        <div className="flex flex-col items-start gap-7 md:flex-row md:items-center md:justify-between">
          <div>
            <Label tone="deep">Stay connected</Label>
            <h2 className="mt-4 max-w-2xl font-display text-[2rem] font-light leading-[1.1] text-deep sm:text-[2.6rem]">
              Prefer to read first? Join the community.
            </h2>
            <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.7] text-deep/85">
              New podcast episodes, thoughtful writing, updates, and conversations about living
              with curiosity and purpose.
            </p>
          </div>
          <Btn to="/#newsletter" variant="light" className="shrink-0">
            Join the Community
          </Btn>
        </div>
      </Section>
    </>
  );
}
