import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "outline" | "ghost";
type ButtonSize = "sm" | "md" | "icon" | "icon-sm";

const base =
  "inline-flex shrink-0 items-center justify-center gap-2 transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  outline: "border border-stroke-400 bg-white text-text-primary-500 hover:bg-stroke-100",
  ghost: "text-text-primary-500 hover:bg-stroke-100",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 rounded-lg px-4 body-small-medium",
  md: "h-11 rounded-xl px-4 body-medium",
  icon: "size-11 rounded-xl",
  "icon-sm": "size-9 rounded-full",
};

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/** Button classes — reuse on <Link> so links and buttons look identical. */
export function buttonVariants({ variant = "outline", size = "md", className }: ButtonStyleOptions = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ComponentPropsWithoutRef<"button"> & Omit<ButtonStyleOptions, "className">;

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonVariants({ variant, size, className })} {...props} />;
}
