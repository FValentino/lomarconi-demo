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

// md = 44px touch target (min-h-11), sm = 40px compact (navbar CTA).
const sizeClasses: Record<NonNullable<ButtonBaseProps["size"]>, string> = {
  md: "min-h-11 px-7 text-sm sm:text-base",
  sm: "min-h-10 px-4 text-sm",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-radius-button font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform] duration-200 ease-out";

// Primary uses the tenant contrast pair (ink/on-primary). Secondary stays quiet and editorial.
const variantClasses: Record<NonNullable<ButtonBaseProps["variant"]>, string> = {
  primary: "border border-primary bg-primary text-on-primary hover:bg-primary/90",
  secondary: "border border-ink/30 bg-transparent text-ink hover:border-ink hover:bg-surface/60",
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
