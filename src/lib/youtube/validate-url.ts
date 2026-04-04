/**
 * Extract a YouTube video ID from various URL formats.
 * Returns null if the URL is not a recognized YouTube URL.
 */
export function extractVideoId(url: string): string | null {
  if (!url || typeof url !== "string") return null;

  const trimmed = url.trim();

  try {
    const parsed = new URL(trimmed);
    const hostname = parsed.hostname.replace(/^www\./, "").replace(/^m\./, "");

    // youtube.com/watch?v=ID
    if (
      (hostname === "youtube.com") &&
      (parsed.pathname === "/watch")
    ) {
      const id = parsed.searchParams.get("v");
      return isValidVideoId(id) ? id : null;
    }

    // youtube.com/embed/ID
    if (hostname === "youtube.com" && parsed.pathname.startsWith("/embed/")) {
      const id = parsed.pathname.split("/embed/")[1]?.split(/[/?#]/)[0] ?? null;
      return isValidVideoId(id) ? id : null;
    }

    // youtube.com/v/ID
    if (hostname === "youtube.com" && parsed.pathname.startsWith("/v/")) {
      const id = parsed.pathname.split("/v/")[1]?.split(/[/?#]/)[0] ?? null;
      return isValidVideoId(id) ? id : null;
    }

    // youtu.be/ID
    if (hostname === "youtu.be") {
      const id = parsed.pathname.slice(1).split(/[/?#]/)[0] ?? null;
      return isValidVideoId(id) ? id : null;
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Check whether a string looks like a valid YouTube video ID (11 chars, alphanumeric + _ + -).
 */
function isValidVideoId(id: string | null | undefined): id is string {
  if (!id) return false;
  return /^[a-zA-Z0-9_-]{11}$/.test(id);
}

/**
 * Returns true if the given string is a recognisable YouTube URL with a valid video ID.
 */
export function isValidYouTubeUrl(url: string): boolean {
  return extractVideoId(url) !== null;
}
