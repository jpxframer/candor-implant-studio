import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "border-white/40 bg-forest-900 text-on-primary hover:bg-forest-800 focus-visible:outline-forest-900",
  secondary:
    "border-line bg-page text-accent hover:bg-line/40 focus-visible:outline-accent",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center rounded-lg border border-solid",
        "text-button font-medium whitespace-nowrap transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2",
        VARIANTS[variant],
        className,
      )}
      {...props}
    />
  );
}
