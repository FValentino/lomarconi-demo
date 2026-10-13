/**
 * MadeByFValentino — personal maker's mark.
 *
 * PORTABLE MASTER FILE. Keep this exact file in every project (or your
 * central snippets location) and import it from each site's footer:
 *
 *   <MadeByFValentino />
 *   <MadeByFValentino href="https://your-portfolio.example" />
 *
 * Self-contained by design: no dependencies, no imports, no fixed colors.
 * The monogram renders with currentColor, so it inherits whatever palette
 * the host project uses.
 */
interface MadeByFValentinoProps {
  /** Optional portfolio/profile URL. When set, the whole credit becomes a link. */
  href?: string;
  /** Extra classes for size/color tweaks; inherits currentColor by design. */
  className?: string;
}

export default function MadeByFValentino({
  href,
  className = "",
}: MadeByFValentinoProps) {
  const content = (
    <>
      <span>diseño y desarrollo</span>
      {/* Mark B1 · balanced sweep — canonical path data, do not redraw */}
      <svg viewBox="0 0 48 48" aria-hidden="true" className="h-3.5 w-3.5">
        <path
          d="M27 8 H10 L26 42 L38 10 M16.6 22 H27"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>FValentino</span>
    </>
  );

  const base = `inline-flex items-center gap-1.5 text-xs font-semibold opacity-60 transition-opacity ${className}`;

  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} hover:opacity-100`}
    >
      {content}
    </a>
  ) : (
    <span className={base}>{content}</span>
  );
}
