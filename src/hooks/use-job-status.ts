"use client";

import { useState, useEffect } from "react";

interface JobStatusState {
  status: string;
  message: string | null;
  error: string | null;
  isComplete: boolean;
  isFailed: boolean;
}

export function useJobStatus(jobId: string): JobStatusState {
  const [status, setStatus] = useState<string>("pending");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [isFailed, setIsFailed] = useState(false);

  useEffect(() => {
    const eventSource = new EventSource(`/api/job/${jobId}/stream`);

    eventSource.addEventListener("status", (event) => {
      const data = JSON.parse(event.data);
      setStatus(data.status);
      setMessage(data.message);
    });

    eventSource.addEventListener("complete", () => {
      setStatus("completed");
      setIsComplete(true);
      eventSource.close();
    });

    eventSource.addEventListener("error", (event) => {
      try {
        const data = JSON.parse((event as MessageEvent).data);
        setError(data.error ?? "Something went wrong");
      } catch {
        setError("Something went wrong");
      }
      setIsFailed(true);
      eventSource.close();
    });

    eventSource.onerror = () => {
      setError("Connection lost. Please try again.");
      setIsFailed(true);
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, [jobId]);

  return { status, message, error, isComplete, isFailed };
}
