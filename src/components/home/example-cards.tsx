"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const EXAMPLES = [
  {
    videoId: "dQw4w9WgXcQ",
    title: "Rick Astley - Never Gonna Give You Up",
    channel: "Rick Astley",
  },
  {
    videoId: "jNQXAC9IVRw",
    title: "Me at the zoo",
    channel: "jawed",
  },
  {
    videoId: "9bZkp7q19f0",
    title: "PSY - GANGNAM STYLE",
    channel: "officialpsy",
  },
];

export default function ExampleCards() {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function handleTry(videoId: string) {
    const url = `https://www.youtube.com/watch?v=${videoId}`;
    setLoadingId(videoId);

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!res.ok) throw new Error("Failed to submit");

      const data = await res.json();
      router.push(`/process/${data.jobId}`);
    } catch {
      setLoadingId(null);
    }
  }

  return (
    <section className="w-full max-w-4xl px-6 pb-24">
      <h2 className="mb-6 text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">
        Try an example
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {EXAMPLES.map((ex) => (
          <Card
            key={ex.videoId}
            className={cn(
              "group cursor-pointer overflow-hidden rounded-2xl bg-card transition-all duration-200",
              "hover:scale-[1.03] hover:shadow-[0_0_24px_oklch(0.65_0.25_280/0.2)]"
            )}
            onClick={() => handleTry(ex.videoId)}
          >
            <div className="relative aspect-video w-full overflow-hidden">
              <Image
                src={`https://img.youtube.com/vi/${ex.videoId}/mqdefault.jpg`}
                alt={ex.title}
                fill
                className="object-cover transition-transform duration-200 group-hover:scale-105"
                unoptimized
              />
            </div>
            <CardContent className="flex items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {ex.title}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {ex.channel}
                </p>
              </div>
              <Button
                size="sm"
                variant="secondary"
                className="shrink-0"
                disabled={loadingId === ex.videoId}
                onClick={(e) => {
                  e.stopPropagation();
                  handleTry(ex.videoId);
                }}
              >
                {loadingId === ex.videoId ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  "Try it"
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
