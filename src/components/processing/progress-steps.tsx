"use client";

import { Check, Loader2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProgressStepsProps {
  status: string;
  message: string | null;
}

const steps = [
  { key: "fetching_metadata", label: "Fetching video info" },
  { key: "fetching_transcript", label: "Reading transcript" },
  { key: "generating_summary", label: "Generating your vibe" },
  { key: "completed", label: "Done!" },
];

function getStepState(
  stepIndex: number,
  currentStatus: string
): "completed" | "active" | "pending" {
  const currentIndex = steps.findIndex((s) => s.key === currentStatus);
  if (currentIndex === -1) return stepIndex === 0 ? "active" : "pending";
  if (stepIndex < currentIndex) return "completed";
  if (stepIndex === currentIndex) return "active";
  return "pending";
}

export default function ProgressSteps({ status }: ProgressStepsProps) {
  return (
    <div className="flex flex-col gap-0">
      {steps.map((step, index) => {
        const state = getStepState(index, status);
        const isLast = index === steps.length - 1;

        return (
          <div key={step.key} className="flex items-start gap-3">
            {/* Indicator column */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors",
                  state === "completed" &&
                    "border-green-500 bg-green-500 text-white",
                  state === "active" &&
                    "border-primary bg-primary/10 text-primary",
                  state === "pending" &&
                    "border-muted-foreground/30 bg-muted text-muted-foreground/50"
                )}
              >
                {state === "completed" && <Check className="h-4 w-4" />}
                {state === "active" && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
                {state === "pending" && <Circle className="h-3 w-3" />}
              </div>
              {!isLast && (
                <div
                  className={cn(
                    "h-8 w-0.5 transition-colors",
                    state === "completed"
                      ? "bg-green-500"
                      : "bg-muted-foreground/20"
                  )}
                />
              )}
            </div>

            {/* Label */}
            <span
              className={cn(
                "pt-1 text-sm font-medium transition-colors",
                state === "completed" && "text-foreground",
                state === "active" && "text-primary",
                state === "pending" && "text-muted-foreground/50"
              )}
            >
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
