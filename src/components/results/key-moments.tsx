"use client";

import { Clock } from "lucide-react";
import { formatTimestamp } from "@/lib/utils";
import type { KeyMoment } from "@/types";

interface KeyMomentsProps {
  moments: KeyMoment[] | null;
  onTimestampClick?: (seconds: number) => void;
}

export default function KeyMoments({
  moments,
  onTimestampClick,
}: KeyMomentsProps) {
  if (!moments || moments.length === 0) return null;

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <Clock className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-semibold text-foreground">Key Moments</h2>
      </div>
      <div className="space-y-4">
        {moments.map((moment, index) => (
          <div key={index} className="flex gap-4">
            <button
              onClick={() =>
                onTimestampClick?.(formatTimestamp(moment.timestamp))
              }
              className="mt-0.5 shrink-0 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
            >
              {moment.timestamp}
            </button>
            <div className="min-w-0">
              <p className="font-medium text-foreground">{moment.title}</p>
              <p className="text-sm text-muted-foreground">
                {moment.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
