"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/shared/navbar";
import VideoHeader from "@/components/results/video-header";
import EmbeddedPlayer from "@/components/results/embedded-player";
import VibeSelector from "@/components/results/vibe-selector";
import SummarySection from "@/components/results/summary-section";
import ThoughtsSection from "@/components/results/thoughts-section";
import KeyMoments from "@/components/results/key-moments";
import KeyQuotes from "@/components/results/key-quotes";
import ThemesSection from "@/components/results/themes-section";
import TranscriptViewer from "@/components/results/transcript-viewer";
import { Skeleton } from "@/components/ui/skeleton";
import type { JobWithSummaries, Summary } from "@/types";

const VIBES = [
  { id: "concise", label: "Concise", description: "Quick TL;DR" },
  { id: "deep_dive", label: "Deep Dive", description: "Full analysis" },
];

export default function ResultsPage({
  params,
}: {
  params: Promise<{ jobId: string }>;
}) {
  const { jobId } = React.use(params);
  const router = useRouter();

  const [data, setData] = useState<JobWithSummaries | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedVibe, setSelectedVibe] = useState("concise");
  const [playerStartTime, setPlayerStartTime] = useState(0);

  useEffect(() => {
    async function fetchJob() {
      try {
        const res = await fetch(`/api/job/${jobId}`);
        if (!res.ok) throw new Error("Failed to fetch job data");
        const json: JobWithSummaries = await res.json();

        if (json.job.status !== "completed") {
          router.push(`/process/${jobId}`);
          return;
        }

        setData(json);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    }

    fetchJob();
  }, [jobId, router]);

  const activeSummary: Summary | undefined = data?.summaries.find(
    (s) => s.vibe === selectedVibe
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-4xl space-y-8 px-4 pt-24 pb-16">
          <Skeleton className="aspect-video w-full rounded-2xl" />
          <Skeleton className="h-8 w-3/4 rounded-lg" />
          <Skeleton className="h-4 w-1/2 rounded-lg" />
          <div className="flex gap-3">
            <Skeleton className="h-10 w-24 rounded-full" />
            <Skeleton className="h-10 w-24 rounded-full" />
          </div>
          <Skeleton className="h-40 w-full rounded-2xl" />
          <div className="grid gap-4 md:grid-cols-2">
            <Skeleton className="h-32 rounded-2xl" />
            <Skeleton className="h-32 rounded-2xl" />
          </div>
        </main>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto flex max-w-4xl flex-col items-center justify-center px-4 pt-24">
          <p className="text-lg text-destructive">
            {error || "Failed to load results."}
          </p>
        </main>
      </div>
    );
  }

  const { job } = data;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-4xl space-y-8 px-4 pt-24 pb-16">
        <VideoHeader
          title={job.title || "Untitled Video"}
          channelName={job.channel_name}
          thumbnailUrl={job.thumbnail_url}
          duration={job.duration}
          publishedAt={job.published_at}
        />

        <EmbeddedPlayer
          videoId={job.video_id}
          startTime={playerStartTime}
        />

        <VibeSelector
          activeVibe={selectedVibe}
          onVibeChange={setSelectedVibe}
          vibes={VIBES}
        />

        <SummarySection summary={activeSummary?.summary ?? null} />

        <ThoughtsSection thoughts={activeSummary?.thoughts ?? null} />

        <KeyMoments
          moments={activeSummary?.key_moments ?? null}
          onTimestampClick={(seconds) => setPlayerStartTime(seconds)}
        />

        <KeyQuotes quotes={activeSummary?.key_quotes ?? null} />

        <ThemesSection themes={activeSummary?.themes ?? null} />

        <TranscriptViewer transcript={job.transcript} />
      </main>
    </div>
  );
}
