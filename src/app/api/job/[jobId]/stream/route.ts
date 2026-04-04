import { NextResponse } from "next/server";
import { getJob } from "@/lib/jobs/manager";
import { runPipeline } from "@/lib/llm/pipeline";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ jobId: string }> }
) {
  const { jobId } = await params;

  const job = await getJob(jobId);
  if (!job) {
    return NextResponse.json({ error: "Job not found" }, { status: 404 });
  }

  const encoder = new TextEncoder();

  if (job.status === "completed") {
    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue(
          encoder.encode(`event: complete\ndata: {"jobId": "${jobId}"}\n\n`)
        );
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  }

  if (job.status === "failed") {
    const stream = new ReadableStream({
      start(controller) {
        const errorMessage = job.error_message ?? "Unknown error";
        controller.enqueue(
          encoder.encode(
            `event: error\ndata: ${JSON.stringify({ error: errorMessage })}\n\n`
          )
        );
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  }

  const stream = new ReadableStream({
    async start(controller) {
      try {
        await runPipeline(
          jobId,
          job.video_url,
          job.video_id,
          (status: string, message: string) => {
            controller.enqueue(
              encoder.encode(
                `event: status\ndata: ${JSON.stringify({ status, message })}\n\n`
              )
            );
          }
        );

        controller.enqueue(
          encoder.encode(`event: complete\ndata: {"jobId": "${jobId}"}\n\n`)
        );
        controller.close();
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Unknown error";
        controller.enqueue(
          encoder.encode(
            `event: error\ndata: ${JSON.stringify({ error: errorMessage })}\n\n`
          )
        );
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
