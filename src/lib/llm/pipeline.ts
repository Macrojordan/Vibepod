import { fetchVideoMetadata } from "@/lib/youtube/metadata";
import { fetchTranscript } from "@/lib/youtube/transcript";
import {
  updateJobStatus,
  updateJobMetadata,
  updateJobTranscript,
  createSummary,
  completeJob,
  failJob,
} from "@/lib/jobs/manager";
import { anthropic } from "@/lib/llm/client";
import { buildPrompt } from "@/lib/llm/prompts";
import { LLMOutputSchema } from "@/lib/llm/types";
import type { TranscriptSegment } from "@/types";

const VIBES = ["concise", "deep_dive"] as const;

function extractJSON(text: string): string {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start !== -1 && end !== -1 && end > start) {
    return text.slice(start, end + 1);
  }
  return text;
}

function transcriptToText(segments: TranscriptSegment[]): string {
  return segments.map((s) => s.text).join(" ");
}

export async function runPipeline(
  jobId: string,
  _videoUrl: string,
  videoId: string,
  onProgress: (status: string, message: string) => void
): Promise<void> {
  try {
    // Step 1: Fetch metadata
    onProgress("fetching_metadata", "Getting video info...");
    await updateJobStatus(jobId, "fetching_metadata", "Getting video info...");
    const metadata = await fetchVideoMetadata(videoId);
    await updateJobMetadata(jobId, {
      title: metadata.title,
      channel_name: metadata.channel_name,
      thumbnail_url: metadata.thumbnail_url,
      duration: metadata.duration,
      published_at: metadata.published_at,
      view_count: metadata.view_count,
    } as Record<string, unknown>);

    // Step 2: Fetch transcript
    onProgress("fetching_transcript", "Reading the transcript...");
    await updateJobStatus(jobId, "fetching_transcript", "Reading the transcript...");
    const transcript = await fetchTranscript(videoId);
    await updateJobTranscript(jobId, transcript);

    // Step 3: Generate summaries for each vibe
    onProgress("generating_summary", "Crafting your vibe...");
    await updateJobStatus(jobId, "generating_summary", "Crafting your vibe...");

    const transcriptText = transcriptToText(transcript);

    for (const vibe of VIBES) {
      const prompt = buildPrompt(
        vibe,
        transcriptText,
        metadata.title ?? "Unknown Title",
        metadata.channel_name ?? "Unknown Channel"
      );

      const response = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4096,
        messages: [{ role: "user", content: prompt }],
      });

      const responseText =
        response.content[0].type === "text" ? response.content[0].text : "";

      let parsed;
      try {
        parsed = JSON.parse(responseText);
      } catch {
        const extracted = extractJSON(responseText);
        parsed = JSON.parse(extracted);
      }

      const validated = LLMOutputSchema.parse(parsed);
      await createSummary(jobId, vibe, validated);
    }

    // Step 4: Mark complete
    onProgress("completed", "Done!");
    await completeJob(jobId);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";
    await failJob(jobId, message);
    throw error;
  }
}
