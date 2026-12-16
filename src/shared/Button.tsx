import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

interface ButtonBaseProps {
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
  className?: string;
  children: ReactNode;
}

export type ButtonAnchorProps = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
export type ButtonElementProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "href">;

export type ButtonProps = ButtonAnchorProps | ButtonElementProps;

// md = 44px touch target (min-h-11), sm = 40px compact (navbar CTA); font
// size rides the size variant so text-sm/text-base never coexist — Tailwind
// resolves conflicting utilities by stylesheet order, not string order.
// Radius: --radius-button (16px, within the AA 16-24px range).
const sizeClasses: Record<NonNullable<ButtonBaseProps["size"]>, string> = {
  md: "min-h-11 px-7 text-base",
  sm: "min-h-10 px-4 text-sm",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-radius-button font-medium transition-colors duration-200";

// primary: #51413B on #DFA39A ≈ 4.5:1 AA; secondary: thin border, transparent bg
const variantClasses: Record<NonNullable<ButtonBaseProps["variant"]>, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary/80",
  secondary: "border border-ink/25 bg-transparent text-ink hover:border-ink/50",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
    ...rest
  } = props;
  const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`.trim();

  if ("href" in rest) {
    const { href, ...anchorRest } = rest;
    const external = /^https?:/.test(href);
    return (
      <a
        {...anchorRest}
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button {...rest} className={classes}>
      {children}
    </button>
  );
}

export function PrimaryButton(props: ButtonProps) {
  return <Button {...props} variant="primary" />;
}

export function SecondaryButton(props: ButtonProps) {
  return <Button {...props} variant="secondary" />;
}
