import { BookOpen } from "lucide-react";
import { Card } from "@/components/ui/card";

interface SummarySectionProps {
  summary: string | null;
}

export default function SummarySection({ summary }: SummarySectionProps) {
  if (!summary) return null;

  return (
    <Card className="rounded-2xl bg-card p-6">
      <div className="mb-4 flex items-center gap-2">
        <BookOpen className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-semibold text-foreground">Summary</h2>
      </div>
      <p className="text-lg leading-relaxed text-foreground/90">{summary}</p>
    </Card>
  );
}
