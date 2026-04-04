"use client";

import { cn } from "@/lib/utils";

interface Vibe {
  id: string;
  label: string;
  description: string;
}

interface VibeSelectorProps {
  activeVibe: string;
  onVibeChange: (vibe: string) => void;
  vibes: Vibe[];
}

export default function VibeSelector({
  activeVibe,
  onVibeChange,
  vibes,
}: VibeSelectorProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {vibes.map((vibe) => (
        <button
          key={vibe.id}
          onClick={() => onVibeChange(vibe.id)}
          className={cn(
            "rounded-full px-6 py-2 text-sm font-medium transition-all",
            activeVibe === vibe.id
              ? "bg-primary text-primary-foreground shadow-md"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          )}
          title={vibe.description}
        >
          {vibe.label}
        </button>
      ))}
    </div>
  );
}
