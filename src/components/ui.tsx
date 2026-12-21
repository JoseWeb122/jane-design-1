import { useId, useState, type ReactNode } from "react";
import { Link, Parallax, cx, Reveal } from "../lib/core";

/* ── Smart image: real janeleder.net asset first, generated fallback second ── */
export function SmartImg({
  src,
  fallback,
  alt,
  className,
  imgClassName,
  loading = "lazy",
}: {
  src: string;
  fallback?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "lazy" | "eager";
}) {
  const [current, setCurrent] = useState(src);
  return (
    <span className={cx("block overflow-hidden", className)}>
      <img
        src={current}
        alt={alt}
        loading={loading}
        decoding="async"
        onError={() => {
          if (fallback && current !== fallback) setCurrent(fallback);
        }}
        className={cx("h-full w-full object-cover", imgClassName)}
      />
    </span>
  );
}

/* ── Parallax image: the moving layer is oversized so the frame never gaps ─ */
export function ParallaxImg({
  src,
  fallback,
  alt,
  className,
  imgClassName,
  amount = 26,
  loading = "lazy",
}: {
  src: string;
  fallback?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  amount?: number;
  loading?: "lazy" | "eager";
}) {
  return (
    <div className={cx("relative overflow-hidden bg-sage/45", className)}>
      <Parallax
        amount={amount}
        className="absolute inset-x-0 -top-[9%] h-[118%]"
      >
        <SmartImg
          src={src}
          fallback={fallback}
          alt={alt}
          loading={loading}
          className="h-full w-full"
          imgClassName={imgClassName}
        />
      </Parallax>
    </div>
  );
}

/* ── Tracked micro-label ─────────────────────────────────────────────────── */
export function Label({
  children,
  className,
  tone = "taupe",
}: {
  children: ReactNode;
  className?: string;
  tone?: "taupe" | "forest" | "deep" | "oat" | "sage";
}) {
  const tones = {
    taupe: "text-taupe",
    forest: "text-forest",
    deep: "text-deep",
    oat: "text-oat/80",
    sage: "text-sage",
  };
  return <span className={cx("label block", tones[tone], className)}>{children}</span>;
}

/* ── Buttons ─────────────────────────────────────────────────────────────── */
type BtnProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "outline" | "ghost" | "light" | "outlineLight" | "outlineOnGreen";
  size?: "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
};

export function Btn({
  children,
  to,
  href,
  onClick,
  variant = "solid",
  size = "md",
  className,
  type = "button",
  disabled,
  ariaLabel,
}: BtnProps) {
  const base =
    "group relative inline-flex items-center justify-center gap-3 label transition-all duration-300 ease-out disabled:opacity-50 disabled:pointer-events-none";
  const sizes = {
    md: "px-6 py-3.5 text-[0.66rem]",
    lg: "px-8 py-4.5 text-[0.7rem]",
  };
  const variants = {
    solid:
      "bg-forest text-oat hover:bg-deep hover:-translate-y-0.5 shadow-[0_1px_0_rgba(53,74,61,0.35)] hover:shadow-[0_10px_24px_-12px_rgba(36,51,42,0.7)]",
    outline:
      "border border-forest/35 text-forest hover:border-forest hover:bg-forest hover:text-oat hover:-translate-y-0.5",
    light:
      "bg-oat text-forest hover:bg-ivory hover:-translate-y-0.5 shadow-[0_10px_24px_-16px_rgba(0,0,0,0.6)]",
    outlineLight:
      "border border-oat/45 text-oat hover:bg-oat hover:text-forest hover:-translate-y-0.5",
    outlineOnGreen:
      "border border-deep/55 text-deep hover:bg-deep hover:text-oat hover:-translate-y-0.5",
    ghost: "text-forest hover:text-moss px-0 py-1 border-b border-transparent hover:border-moss",
  };
  const cls = cx(base, sizes[size], variants[variant], className);

  const inner = (
    <>
      <span>{children}</span>
      {variant !== "ghost" && (
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M4 12h15M13 6l6 6-6 6" />
        </svg>
      )}
    </>
  );

  if (to) return <Link to={to} className={cls} aria-label={ariaLabel}>{inner}</Link>;
  if (href)
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className={cls}
        aria-label={ariaLabel}
      >
        {inner}
      </a>
    );
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}

/* ── Section shell with the left marginal rail ───────────────────────────── */
export function Section({
  children,
  folio,
  marker,
  id,
  tone = "oat",
  className,
  rail = true,
}: {
  children: ReactNode;
  folio?: string;
  marker?: string;
  id?: string;
  tone?: "oat" | "ivory" | "fern" | "forest";
  className?: string;
  rail?: boolean;
}) {
  const tones = {
    oat: "bg-oat text-charcoal",
    ivory: "bg-ivory text-charcoal",
    fern: "bg-fern text-deep",
    forest: "bg-forest text-oat",
  };
  const onGreen = tone === "fern";
  const onDark = tone === "forest";
  const railTone = onGreen ? "text-deep/75" : onDark ? "text-oat/60" : "text-taupe";
  const folioTone = onGreen ? "text-deep/30" : onDark ? "text-oat/30" : "text-sage";

  return (
    <section id={id} className={cx("relative", tones[tone], className)}>
      <div className="relative mx-auto w-full max-w-[1440px] px-6 sm:px-8 lg:px-14 xl:pl-32">
        {rail && folio && (
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 hidden h-full w-20 select-none flex-col items-center gap-5 pt-14 xl:flex"
          >
            <span className={cx("folio text-[4.5rem]", folioTone)}>{folio}</span>
            <span
              className={cx(
                "h-16 w-px",
                onGreen ? "bg-deep/35" : onDark ? "bg-oat/30" : "bg-forest/25",
              )}
            />
            {marker && (
              <span className={cx("vertical-rl label whitespace-nowrap", railTone)}>{marker}</span>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/* ── Editorial heading block ─────────────────────────────────────────────── */
export function Heading({
  eyebrow,
  title,
  intro,
  tone = "forest",
  className,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "forest" | "oat" | "green";
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cx(align === "center" && "text-center", className)}>
      <Reveal>
        <Label
          tone={tone === "oat" ? "sage" : tone === "green" ? "deep" : "taupe"}
          className={align === "center" ? "mx-auto w-fit" : ""}
        >
          {eyebrow}
        </Label>
      </Reveal>
      <Reveal delay={0.06}>
        <h2
          className={cx(
            "mt-5 text-h2 leading-[1.03]",
            tone === "oat" ? "text-oat" : tone === "green" ? "text-deep" : "text-forest",
            align === "center" && "mx-auto max-w-4xl",
          )}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.12}>
          <div
            className={cx(
              "mt-6 text-[1.02rem] leading-[1.75]",
              tone === "oat" ? "text-oat/85" : tone === "green" ? "text-deep/90" : "text-charcoal/80",
              align === "center" ? "mx-auto max-w-2xl" : "measure",
            )}
          >
            {intro}
          </div>
        </Reveal>
      )}
    </div>
  );
}

/* ── Form field with validation ──────────────────────────────────────────── */
export function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  as = "input",
  placeholder,
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  as?: "input" | "textarea";
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  const id = useId();
  const shared =
    "w-full bg-transparent border-0 border-b border-forest/25 px-0 py-3 text-[0.98rem] text-charcoal placeholder:text-taupe/70 focus:border-forest focus:outline-none transition-colors duration-300";
  return (
    <div>
      <label htmlFor={id} className="label-sm block text-taupe">
        {label}
        {required && <span className="text-moss"> *</span>}
      </label>
      {as === "input" ? (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? id + "-err" : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={cx(shared, error && "border-[#A6543F]")}
        />
      ) : (
        <textarea
          id={id}
          name={name}
          rows={5}
          value={value}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? id + "-err" : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={cx(shared, "resize-y", error && "border-[#A6543F]")}
        />
      )}
      <div className="min-h-[1.15rem] pt-1.5">
        {error && (
          <p id={id + "-err"} role="alert" className="text-[0.74rem] text-[#8E4634]">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

/* ── Newsletter / contact success panel ──────────────────────────────────── */
export function FormSuccess({
  title,
  body,
  onReset,
  resetLabel = "Send another",
}: {
  title: string;
  body: ReactNode;
  onReset: () => void;
  resetLabel?: string;
}) {
  return (
    <div
      role="status"
      className="border border-forest/25 bg-oat/60 p-8 sm:p-10"
      style={{ animation: "none" }}
    >
      <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-forest text-oat">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M5 13l4 4L19 7" />
        </svg>
      </span>
      <h3 className="text-[1.6rem] leading-tight">{title}</h3>
      <div className="mt-3 text-[0.95rem] leading-relaxed text-charcoal/80">{body}</div>
      <button
        type="button"
        onClick={onReset}
        className="label mt-6 border-b border-forest/40 pb-1 text-forest transition-colors hover:border-forest"
      >
        {resetLabel}
      </button>
    </div>
  );
}
