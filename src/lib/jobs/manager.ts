import { supabaseAdmin } from "@/lib/supabase/server";
import type {
  Job,
  JobStatus,
  VibeType,
  Summary,
  TranscriptSegment,
  JobWithSummaries,
} from "@/types";

/**
 * Create a new job record for the given video.
 */
export async function createJob(
  videoUrl: string,
  videoId: string
): Promise<Job> {
  const { data, error } = await supabaseAdmin
    .from("jobs")
    .insert({ video_url: videoUrl, video_id: videoId, status: "pending" })
    .select()
    .single();

  if (error) throw new Error(`Failed to create job: ${error.message}`);
  return data as Job;
}

/**
 * Update job status and optional status message.
 */
export async function updateJobStatus(
  jobId: string,
  status: JobStatus,
  statusMessage?: string
): Promise<void> {
  const update: Record<string, unknown> = { status };
  if (statusMessage !== undefined) update.status_message = statusMessage;

  const { error } = await supabaseAdmin
    .from("jobs")
    .update(update)
    .eq("id", jobId);

  if (error) throw new Error(`Failed to update job status: ${error.message}`);
}

/**
 * Patch arbitrary metadata fields on a job.
 */
export async function updateJobMetadata(
  jobId: string,
  metadata: Record<string, unknown>
): Promise<void> {
  const { error } = await supabaseAdmin
    .from("jobs")
    .update(metadata)
    .eq("id", jobId);

  if (error)
    throw new Error(`Failed to update job metadata: ${error.message}`);
}

/**
 * Store the transcript on a job.
 */
export async function updateJobTranscript(
  jobId: string,
  transcript: TranscriptSegment[]
): Promise<void> {
  const { error } = await supabaseAdmin
    .from("jobs")
    .update({ transcript })
    .eq("id", jobId);

  if (error)
    throw new Error(`Failed to update job transcript: ${error.message}`);
}

/**
 * Mark a job as failed with an error message.
 */
export async function failJob(
  jobId: string,
  errorMessage: string
): Promise<void> {
  const { error } = await supabaseAdmin
    .from("jobs")
    .update({ status: "failed", error_message: errorMessage })
    .eq("id", jobId);

  if (error) throw new Error(`Failed to fail job: ${error.message}`);
}

/**
 * Mark a job as completed.
 */
export async function completeJob(jobId: string): Promise<void> {
  const { error } = await supabaseAdmin
    .from("jobs")
    .update({ status: "completed", status_message: "Done" })
    .eq("id", jobId);

  if (error) throw new Error(`Failed to complete job: ${error.message}`);
}

/**
 * Fetch a single job by ID.
 */
export async function getJob(jobId: string): Promise<Job | null> {
  const { data, error } = await supabaseAdmin
    .from("jobs")
    .select()
    .eq("id", jobId)
    .single();

  if (error && error.code === "PGRST116") return null; // not found
  if (error) throw new Error(`Failed to get job: ${error.message}`);
  return data as Job;
}

/**
 * Fetch a job together with all its summaries.
 */
export async function getJobWithSummaries(
  jobId: string
): Promise<JobWithSummaries | null> {
  const { data: job, error: jobError } = await supabaseAdmin
    .from("jobs")
    .select()
    .eq("id", jobId)
    .single();

  if (jobError && jobError.code === "PGRST116") return null;
  if (jobError) throw new Error(`Failed to get job: ${jobError.message}`);

  const { data: summaries, error: sumError } = await supabaseAdmin
    .from("summaries")
    .select()
    .eq("job_id", jobId);

  if (sumError)
    throw new Error(`Failed to get summaries: ${sumError.message}`);

  return { job: job as Job, summaries: (summaries ?? []) as Summary[] };
}

/**
 * Find an existing completed job for the given video ID.
 */
export async function findExistingJob(
  videoId: string
): Promise<Job | null> {
  const { data, error } = await supabaseAdmin
    .from("jobs")
    .select()
    .eq("video_id", videoId)
    .eq("status", "completed")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw new Error(`Failed to find existing job: ${error.message}`);
  return (data as Job) ?? null;
}

/**
 * Create a summary record for a job.
 */
export async function createSummary(
  jobId: string,
  vibe: VibeType,
  data: Partial<Summary>
): Promise<Summary> {
  const { data: row, error } = await supabaseAdmin
    .from("summaries")
    .insert({
      job_id: jobId,
      vibe,
      summary: data.summary ?? null,
      thoughts: data.thoughts ?? null,
      key_moments: data.key_moments ?? null,
      key_quotes: data.key_quotes ?? null,
      themes: data.themes ?? null,
    })
    .select()
    .single();

  if (error) throw new Error(`Failed to create summary: ${error.message}`);
  return row as Summary;
}
