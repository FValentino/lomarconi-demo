import type { HTMLAttributes, ReactNode } from "react";

type SectionTone = "default" | "nude" | "cream";

const TONE_CLASSES: Record<SectionTone, string> = {
  default: "",
  nude: "bg-secondary/45",
  cream: "bg-accent/35",
};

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
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-ink/70 sm:text-sm">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className="mt-4 font-display text-4xl font-normal leading-[0.95] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
      {lead ? (
        <p className={`${centered ? "mx-auto " : ""}mt-5 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg`}>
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
  tone?: SectionTone;
  children: ReactNode;
}

export function Section({
  headingId,
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "default",
  className = "",
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      aria-labelledby={headingId}
      className={`py-14 sm:py-20 lg:py-28 ${TONE_CLASSES[tone]} ${className}`.trim()}
      {...rest}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          id={headingId}
          eyebrow={eyebrow}
          title={title}
          lead={lead}
          align={align}
        />
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}