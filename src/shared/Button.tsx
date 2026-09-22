import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

interface ButtonBaseProps {
  variant?: "primary" | "secondary";
  className?: string;
  children: ReactNode;
}

export type ButtonAnchorProps = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
export type ButtonElementProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "href">;

export type ButtonProps = ButtonAnchorProps | ButtonElementProps;

// 44px min touch target (min-h-11); radius uses --radius-button (16px, within 16-24px requirement)
const baseClasses =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-radius-button px-7 text-base font-medium transition-colors duration-200";

// primary: #4A3A33 on #C8A58A = 4.7:1 AA; secondary: thin border, transparent bg
const variantClasses: Record<NonNullable<ButtonBaseProps["variant"]>, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary/80",
  secondary: "border border-ink/25 bg-transparent text-ink hover:border-ink/50",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", className = "", children, ...rest } = props;
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`.trim();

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

export const PrimaryButton = (props: ButtonProps) => (
  <Button {...props} variant="primary" />
);
export const SecondaryButton = (props: ButtonProps) => (
  <Button {...props} variant="secondary" />
);