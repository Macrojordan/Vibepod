import { Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Theme } from "@/types";

interface ThemesSectionProps {
  themes: Theme[] | null;
}

export default function ThemesSection({ themes }: ThemesSectionProps) {
  if (!themes || themes.length === 0) return null;

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <Tag className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-semibold text-foreground">Themes</h2>
      </div>
      <div className="flex flex-wrap gap-3">
        {themes.map((theme, index) => (
          <div key={index} className="space-y-1">
            <Badge variant="secondary" className="px-3 py-1 text-sm">
              {theme.name}
            </Badge>
            <p className="px-1 text-xs text-muted-foreground">
              {theme.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
