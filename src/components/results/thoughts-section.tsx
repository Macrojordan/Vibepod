import { Lightbulb } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { Thought } from "@/types";

interface ThoughtsSectionProps {
  thoughts: Thought[] | null;
}

export default function ThoughtsSection({ thoughts }: ThoughtsSectionProps) {
  if (!thoughts || thoughts.length === 0) return null;

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <Lightbulb className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-semibold text-foreground">
          Key Thoughts
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {thoughts.map((thought, index) => (
          <Card key={index} className="rounded-2xl bg-card p-6">
            <h3 className="mb-2 font-semibold text-primary">{thought.title}</h3>
            <p className="text-sm text-muted-foreground">{thought.body}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
