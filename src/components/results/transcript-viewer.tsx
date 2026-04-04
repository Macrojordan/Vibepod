"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";
import { cn, formatDuration } from "@/lib/utils";
import type { TranscriptSegment } from "@/types";

interface TranscriptViewerProps {
  transcript: TranscriptSegment[] | null;
}

export default function TranscriptViewer({
  transcript,
}: TranscriptViewerProps) {
  const [expanded, setExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  if (!transcript || transcript.length === 0) return null;

  const filtered = searchQuery
    ? transcript.filter((seg) =>
        seg.text.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : transcript;

  return (
    <div className="rounded-2xl border border-border bg-card">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between p-6 text-left font-semibold text-foreground transition-colors hover:text-primary"
      >
        <span>{expanded ? "Hide Transcript" : "Show Transcript"}</span>
        {expanded ? (
          <ChevronUp className="h-5 w-5" />
        ) : (
          <ChevronDown className="h-5 w-5" />
        )}
      </button>

      {expanded && (
        <div className="border-t border-border px-6 pb-6">
          <div className="relative my-4">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search transcript..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-border bg-background py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="max-h-96 space-y-3 overflow-y-auto">
            {filtered.map((segment, index) => (
              <div key={index} className="flex gap-3">
                <span
                  className={cn(
                    "shrink-0 cursor-pointer text-sm font-medium text-primary hover:underline"
                  )}
                >
                  {formatDuration(Math.floor(segment.start))}
                </span>
                <p className="text-sm text-foreground/80">{segment.text}</p>
              </div>
            ))}
            {filtered.length === 0 && (
              <p className="py-4 text-center text-sm text-muted-foreground">
                No matching segments found.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
