import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type Variant = "primary" | "secondary" | "outline";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

type AnchorButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = AnchorButtonProps | NativeButtonProps;

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-brand-main text-text-white shadow-md shadow-brand-dark/15 hover:bg-brand-dark focus-visible:outline-brand-light",
  secondary:
    "bg-background-white text-brand-dark hover:bg-background-secondary focus-visible:outline-brand-light",
  outline:
    "border border-border-medium bg-background-white/90 text-text-primary hover:bg-background-secondary focus-visible:outline-brand-main",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer whitespace-nowrap";

function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`.trim();

  if ("href" in props && props.href !== undefined) {
    return (
      <a className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={(props as NativeButtonProps).type ?? "button"}
      className={classes}
      {...(props as NativeButtonProps)}
    >
      {children}
    </button>
  );
}

export default Button;
