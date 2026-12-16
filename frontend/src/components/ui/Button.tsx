import Link from "next/link";

import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import { cn } from "@/lib/utils";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;

  variant?:
    | "primary"
    | "outline"
    | "glass"
    | "dark";

  children: ReactNode;
}

export default function Button({
  href,
  variant = "primary",
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center justify-center gap-2",
    "rounded-full px-7 py-3.5",
    "text-[15px] font-semibold",
    "transition-all duration-300",
    "disabled:opacity-40",

    {
      "bg-gold text-obsidian hover:bg-gold-light":
        variant === "primary",

      "border border-gold text-gold hover:bg-gold hover:text-obsidian":
        variant === "outline",

      "border border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white/20":
        variant === "glass",

      "bg-obsidian text-white hover:bg-neutral-800":
        variant === "dark",
    },

    className
  );

  if (href && !disabled) {
    return (
      <Link
        href={href}
        className={styles}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={styles}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}