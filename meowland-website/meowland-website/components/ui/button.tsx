import * as React from "react";
import { cn } from "@/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm";
};

export function Button({ className, variant = "default", size = "default", ...props }: Props) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-meow-amber disabled:pointer-events-none disabled:opacity-50",
        variant === "default" && "bg-[#d99a52] text-[#1b1209] shadow-[0_8px_30px_rgba(217,154,82,.18)] hover:-translate-y-0.5 hover:bg-[#e6aa65]",
        variant === "outline" && "border border-white/15 bg-white/[0.04] text-white hover:border-meow-amber/60 hover:bg-white/[0.08]",
        variant === "ghost" && "text-white/65 hover:bg-white/[0.06] hover:text-white",
        size === "default" ? "px-6 py-3.5 text-sm" : "px-4 py-2 text-xs",
        className
      )}
      {...props}
    />
  );
}
