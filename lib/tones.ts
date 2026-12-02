import type { Tone } from "@/types/dashboard";

/**
 * Tone → class maps. Tailwind only generates classes it can see as full
 * strings, so every variant is spelled out here (never build them dynamically).
 */

/** Soft background + strong text — badges, pills */
export const softToneClasses: Record<Tone, string> = {
  primary: "bg-primary-50 text-primary-600",
  success: "bg-success-50 text-success-600",
  warning: "bg-warning-50 text-warning-500",
  danger: "bg-danger-50 text-danger-600",
  info: "bg-info-50 text-info-600",
  accent: "bg-accent-50 text-accent-600",
  gold: "bg-warning-100 text-warning-700",
};

/** Gradient fill + white foreground — icon bubbles */
export const gradientToneClasses: Record<Tone, string> = {
  primary: "bg-linear-to-br from-primary-400 to-primary-600 text-white",
  success: "bg-linear-to-br from-success-400 to-success-600 text-white",
  warning: "bg-linear-to-br from-warning-400 to-warning-600 text-white",
  danger: "bg-linear-to-br from-danger-400 to-danger-600 text-white",
  info: "bg-linear-to-br from-info-400 to-info-600 text-white",
  accent: "bg-linear-to-br from-accent-400 to-accent-600 text-white",
  gold: "bg-linear-to-br from-warning-500 to-warning-700 text-white",
};
