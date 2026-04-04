import { Card } from "@/components/ui/card";
import type { KeyQuote } from "@/types";

interface KeyQuotesProps {
  quotes: KeyQuote[] | null;
}

export default function KeyQuotes({ quotes }: KeyQuotesProps) {
  if (!quotes || quotes.length === 0) return null;

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <span className="text-2xl text-primary">&ldquo;</span>
        <h2 className="text-xl font-semibold text-foreground">Key Quotes</h2>
      </div>
      <div className="space-y-4">
        {quotes.map((quote, index) => (
          <Card
            key={index}
            className="rounded-2xl border-l-4 border-l-primary bg-card p-6"
          >
            <span className="select-none text-6xl leading-none text-primary/30">
              &ldquo;
            </span>
            <p className="mt-[-1rem] text-lg italic text-foreground">
              {quote.quote}
            </p>
            <div className="mt-3">
              <p className="font-semibold text-foreground">{quote.speaker}</p>
              <p className="text-sm text-muted-foreground">{quote.context}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
