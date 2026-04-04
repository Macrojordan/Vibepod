import { NextResponse } from "next/server";
import { extractVideoId } from "@/lib/youtube/validate-url";
import { findExistingJob, createJob } from "@/lib/jobs/manager";

export async function POST(request: Request) {
  try {
    const { url } = (await request.json()) as { url: string };

    const videoId = extractVideoId(url);
    if (!videoId) {
      return NextResponse.json(
        { error: "Invalid YouTube URL" },
        { status: 400 }
      );
    }

    const existingJob = await findExistingJob(videoId);
    if (existingJob) {
      return NextResponse.json({ jobId: existingJob.id, cached: true });
    }

    const newJob = await createJob(url, videoId);
    return NextResponse.json({ jobId: newJob.id, cached: false });
  } catch (error) {
    console.error("Submit error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
