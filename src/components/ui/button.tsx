import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "border-white/40 bg-forest-900 text-on-primary hover:bg-forest-800 focus-visible:outline-forest-900",
  secondary:
    "border-line bg-page text-accent hover:bg-line/40 focus-visible:outline-accent",
};

const DEFAULT_TYPE = "text-button font-medium";

function styles(
  variant: ButtonVariant = "primary",
  className?: string,
  typeClassName = DEFAULT_TYPE,
) {
  return cn(
    "inline-flex cursor-pointer items-center justify-center rounded-lg border border-solid",
    "whitespace-nowrap transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    typeClassName,
    VARIANTS[variant],
    className,
  );
}

type SharedProps = {
  variant?: ButtonVariant;
  className?: string;
  /* Replaces the default button type rather than competing with it. The sticky
     call CTA is the one place the design asks for Mobile/Body instead, and
     passing that through `className` would silently lose: Tailwind emits
     `text-button`/`font-medium` after `text-body`/`font-normal` whatever the
     attribute order, and `cn()` is a plain joiner with no conflict resolution.
     See gotcha #1 in PROJECT_MEMORY.md. */
  typeClassName?: string;
};

/* Two shapes, discriminated on `href`: without one this renders a <button>,
   with one a real <a>. `href?: undefined` rather than `href?: string` is what
   lets TypeScript narrow the union in the component below. */
type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonLinkProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

export function Button(props: ButtonProps | ButtonLinkProps) {
  /* A CTA that goes somewhere is a link, not a button. Rendering the real
     element keeps Enter, middle-click and "copy link address" working, and the
     in-page jump still happens with JS disabled.

     Only an app route goes through the router. A fragment or a `tel:` must be
     a plain <a>: next/link intercepts the click and does pushState plus its own
     scroll, which skips the browser's "scroll to the fragment AND focus it"
     step, so keyboard focus is left behind at the top of the page. A real
     anchor gets smooth scrolling, `scroll-margin-top` and focus for free. */
  if (props.href !== undefined) {
    const { variant, className, typeClassName, ...linkProps } = props;
    const classes = styles(variant, className, typeClassName);
    return props.href.startsWith("/") ? (
      <Link {...linkProps} href={props.href} className={classes} />
    ) : (
      <a {...linkProps} className={classes} />
    );
  }

  const { variant, className, typeClassName, type = "button", ...buttonProps } =
    props;
  return (
    <button
      {...buttonProps}
      type={type}
      className={styles(variant, className, typeClassName)}
    />
  );
}
