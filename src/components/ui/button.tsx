import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-secondary text-surface hover:bg-secondary-dark",
  secondary: "border border-primary/30 text-primary hover:border-primary hover:bg-primary/5",
  dark: "bg-primary text-surface hover:bg-primary/85",
  light: "bg-surface text-primary hover:bg-accent",
  ghost: "text-primary hover:bg-primary/8",
  danger: "bg-danger text-surface hover:bg-danger/85",
};

interface Style {
  variant?: keyof typeof variants;
  size?: "md" | "sm";
  className?: string;
}

/** Use em <Link> para navegação; use <Button> para ações. */
export const buttonClass = ({ variant = "primary", size = "md", className }: Style = {}) =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-control font-semibold transition-colors active:translate-y-px disabled:opacity-50",
    size === "md" ? "min-h-12 px-5 text-base" : "min-h-10 px-3.5 text-sm",
    variants[variant],
    className,
  );

export function Button({ variant, size, className, type = "button", ...props }: Style & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={buttonClass({ variant, size, className })} {...props} />;
}
