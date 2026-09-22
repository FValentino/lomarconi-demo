import type { HTMLAttributes, ReactNode } from "react";

export interface SectionHeadingProps {
  /** id used by the owning <section aria-labelledby> — must be unique per page */
  id: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={centered ? "text-center" : ""}>
      {eyebrow ? (
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-ink/80">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl"
      >
        {title}
      </h2>
      {lead ? (
        <p className={`${centered ? "mx-auto " : ""}mt-3 max-w-2xl text-ink/80`}>
          {lead}
        </p>
      ) : null}
    </div>
  );
}

export interface SectionProps
  extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** heading id this section announces via aria-labelledby */
  headingId: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  children: ReactNode;
}

export function Section({
  headingId,
  eyebrow,
  title,
  lead,
  align = "left",
  className = "",
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      aria-labelledby={headingId}
      className={`py-16 sm:py-24 ${className}`.trim()}
      {...rest}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id={headingId}
          eyebrow={eyebrow}
          title={title}
          lead={lead}
          align={align}
        />
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}