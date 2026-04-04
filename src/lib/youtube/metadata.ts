interface VideoMetadata {
  title: string | null;
  channel_name: string | null;
  thumbnail_url: string | null;
  duration: number | null;
  published_at: string | null;
  view_count: number | null;
}

/**
 * Fetch video metadata. Uses the YouTube Data API v3 when YOUTUBE_API_KEY is
 * available; otherwise falls back to constructing what we can from the video ID.
 */
export async function fetchVideoMetadata(
  videoId: string
): Promise<VideoMetadata> {
  const apiKey = process.env.YOUTUBE_API_KEY;

  if (apiKey) {
    return fetchWithApi(videoId, apiKey);
  }

  return buildFallbackMetadata(videoId);
}

async function fetchWithApi(
  videoId: string,
  apiKey: string
): Promise<VideoMetadata> {
  const url = new URL("https://www.googleapis.com/youtube/v3/videos");
  url.searchParams.set("part", "snippet,contentDetails,statistics");
  url.searchParams.set("id", videoId);
  url.searchParams.set("key", apiKey);

  const res = await fetch(url.toString());

  if (!res.ok) {
    throw new Error(
      `YouTube API error: ${res.status} ${res.statusText}`
    );
  }

  const data = await res.json();
  const item = data.items?.[0];

  if (!item) {
    throw new Error(`Video not found: ${videoId}`);
  }

  return {
    title: item.snippet?.title ?? null,
    channel_name: item.snippet?.channelTitle ?? null,
    thumbnail_url:
      item.snippet?.thumbnails?.maxres?.url ??
      item.snippet?.thumbnails?.high?.url ??
      item.snippet?.thumbnails?.default?.url ??
      null,
    duration: parseDuration(item.contentDetails?.duration),
    published_at: item.snippet?.publishedAt ?? null,
    view_count: item.statistics?.viewCount
      ? parseInt(item.statistics.viewCount, 10)
      : null,
  };
}

/**
 * Parse an ISO 8601 duration string (e.g. "PT1H2M3S") into total seconds.
 */
function parseDuration(iso: string | undefined | null): number | null {
  if (!iso) return null;
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return null;
  const hours = parseInt(match[1] || "0", 10);
  const minutes = parseInt(match[2] || "0", 10);
  const seconds = parseInt(match[3] || "0", 10);
  return hours * 3600 + minutes * 60 + seconds;
}

/**
 * Fallback when no API key is configured. Constructs a thumbnail URL and
 * returns null for fields we cannot determine without the API.
 */
function buildFallbackMetadata(videoId: string): VideoMetadata {
  return {
    title: null,
    channel_name: null,
    thumbnail_url: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
    duration: null,
    published_at: null,
    view_count: null,
  };
}
