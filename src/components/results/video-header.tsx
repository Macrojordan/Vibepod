import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDuration } from "@/lib/utils";

interface VideoHeaderProps {
  title: string;
  channelName: string | null;
  thumbnailUrl: string | null;
  duration: number | null;
  publishedAt: string | null;
}

export default function VideoHeader({
  title,
  channelName,
  thumbnailUrl,
  duration,
  publishedAt,
}: VideoHeaderProps) {
  return (
    <Card className="overflow-hidden rounded-2xl">
      {thumbnailUrl && (
        <div className="relative aspect-video w-full">
          <Image
            src={thumbnailUrl}
            alt={title}
            fill
            className="rounded-t-2xl object-cover"
            priority
          />
          {duration !== null && (
            <Badge className="absolute bottom-3 right-3 bg-black/70 text-white hover:bg-black/70">
              {formatDuration(duration)}
            </Badge>
          )}
        </div>
      )}
      <div className="space-y-2 p-6">
        <h1 className="text-2xl font-bold text-foreground">{title}</h1>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          {channelName && <span>{channelName}</span>}
          {channelName && publishedAt && (
            <span className="text-muted-foreground/50">·</span>
          )}
          {publishedAt && (
            <span>
              {new Date(publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
