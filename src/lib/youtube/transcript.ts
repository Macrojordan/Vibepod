import { YoutubeTranscript } from "youtube-transcript";
import type { TranscriptSegment } from "@/types";

/**
 * Fetch the transcript for a YouTube video and return normalised segments.
 */
export async function fetchTranscript(
  videoId: string
): Promise<TranscriptSegment[]> {
  try {
    const items = await YoutubeTranscript.fetchTranscript(videoId);

    return items.map((item) => ({
      text: item.text,
      start: item.offset / 1000, // ms -> seconds
      duration: item.duration / 1000,
    }));
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown transcript error";
    throw new Error(`Failed to fetch transcript for ${videoId}: ${message}`);
  }
}
