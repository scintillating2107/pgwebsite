import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-primary text-white hover:bg-primary-light shadow-md shadow-primary/20 focus-visible:ring-primary",
  secondary:
    "bg-white text-primary border border-primary/20 hover:bg-cream focus-visible:ring-primary",
  accent:
    "bg-accent text-charcoal hover:bg-accent/90 focus-visible:ring-accent",
  ghost: "bg-transparent text-primary hover:bg-primary/5 focus-visible:ring-primary",
  whatsapp:
    "bg-[#25D366] text-white hover:bg-[#20bd5a] focus-visible:ring-[#25D366]",
} as const;

const sizes = {
  sm: "text-sm px-4 py-2",
  md: "text-sm sm:text-base px-5 py-2.5",
  lg: "px-6 py-3 text-base",
} as const;

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

type BaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: BaseProps &
  (
    | (React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: never })
    | (React.AnchorHTMLAttributes<HTMLAnchorElement> & {
        href: string;
        external?: boolean;
      })
  )) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    variants[variant],
    sizes[size],
    className
  );

  if ("href" in props && props.href) {
    const { href, external, ...rest } = props;
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={classes}
      {...buttonProps}
    >
      {children}
    </button>
  );
}