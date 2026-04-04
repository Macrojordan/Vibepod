"use client";

import { cn } from "@/lib/utils";

interface EmbeddedPlayerProps {
  videoId: string;
  startTime?: number;
}

export default function EmbeddedPlayer({
  videoId,
  startTime,
}: EmbeddedPlayerProps) {
  return (
    <div className={cn("overflow-hidden rounded-2xl")}>
      <div className="relative aspect-video w-full">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?start=${startTime || 0}&autoplay=0`}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title="YouTube video player"
        />
      </div>
    </div>
  );
}
