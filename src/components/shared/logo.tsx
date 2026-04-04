"use client";

import { Podcast } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Podcast className="h-6 w-6 text-primary drop-shadow-[0_0_8px_oklch(0.65_0.25_280/0.6)]" />
      <span className="text-xl font-bold text-foreground">VibePod</span>
    </div>
  );
}
