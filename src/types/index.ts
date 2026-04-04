// Job statuses
export type JobStatus =
  | "pending"
  | "fetching_metadata"
  | "fetching_transcript"
  | "generating_summary"
  | "completed"
  | "failed";

// Vibe types
export type VibeType = "concise" | "deep_dive";

// Transcript segment
export interface TranscriptSegment {
  text: string;
  start: number; // seconds offset
  duration: number;
}

// Job record (matches Supabase jobs table)
export interface Job {
  id: string; // UUID
  video_id: string;
  video_url: string;
  status: JobStatus;
  status_message: string | null;
  error_message: string | null;
  title: string | null;
  channel_name: string | null;
  thumbnail_url: string | null;
  duration: number | null; // seconds
  published_at: string | null;
  view_count: number | null;
  transcript: TranscriptSegment[] | null;
  created_at: string;
  updated_at: string;
}

// Summary sub-types
export interface Thought {
  title: string;
  body: string;
}

export interface KeyMoment {
  timestamp: string;
  title: string;
  description: string;
}

export interface KeyQuote {
  quote: string;
  speaker: string;
  context: string;
}

export interface Theme {
  name: string;
  description: string;
}

// Summary record (matches Supabase summaries table)
export interface Summary {
  id: string;
  job_id: string;
  vibe: VibeType;
  summary: string | null;
  thoughts: Thought[] | null;
  key_moments: KeyMoment[] | null;
  key_quotes: KeyQuote[] | null;
  themes: Theme[] | null;
  created_at: string;
}

// API responses
export interface JobWithSummaries {
  job: Job;
  summaries: Summary[];
}

export interface SubmitResponse {
  jobId: string;
  cached: boolean;
}

// SSE event types
export interface SSEStatusEvent {
  status: JobStatus;
  message: string;
}

export interface SSECompleteEvent {
  jobId: string;
}

export interface SSEErrorEvent {
  error: string;
}
