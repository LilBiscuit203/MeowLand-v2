import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-2xl border border-white/[0.08] bg-white/[0.035] shadow-[0_18px_70px_rgba(0,0,0,.12)]", className)} {...props} />;
}
