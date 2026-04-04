"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle } from "lucide-react";
import Logo from "@/components/shared/logo";
import ProgressSteps from "@/components/processing/progress-steps";
import FunMessage from "@/components/processing/fun-message";
import { useJobStatus } from "@/hooks/use-job-status";
import { Button } from "@/components/ui/button";

export default function ProcessPage({
  params,
}: {
  params: Promise<{ jobId: string }>;
}) {
  const { jobId } = React.use(params);
  const router = useRouter();
  const { status, message, error, isComplete, isFailed } =
    useJobStatus(jobId);

  useEffect(() => {
    if (isComplete) {
      router.push(`/results/${jobId}`);
    }
  }, [isComplete, jobId, router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <div className="flex w-full max-w-md flex-col items-center gap-8">
        <Logo />

        {isFailed ? (
          <div className="flex flex-col items-center gap-4 text-center">
            <AlertCircle className="h-12 w-12 text-destructive" />
            <p className="text-sm text-destructive">
              {error ?? "Something went wrong"}
            </p>
            <Button variant="outline" onClick={() => router.push("/")}>
              Try Again
            </Button>
          </div>
        ) : (
          <>
            <ProgressSteps status={status} message={message} />
            <FunMessage />
          </>
        )}
      </div>
    </div>
  );
}
