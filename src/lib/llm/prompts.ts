const MAX_TRANSCRIPT_LENGTH = 100000;

const VIBE_INSTRUCTIONS = {
  concise: `You are writing a CONCISE summary. Keep it brief, punchy, and TL;DR style.
- Summary: 2-3 paragraphs max. Get to the point fast.
- Key moments: 3-5 of the most important moments only.
- Key quotes: Only the top, most impactful quotes.
- Thoughts: Short, punchy analytical observations.
- Themes: The 2-4 dominant themes only.`,

  deep_dive: `You are writing a DEEP DIVE analysis. Be thorough and comprehensive.
- Summary: 5-8 paragraphs with full context and nuance.
- Key moments: All significant moments worth noting.
- Key quotes: Extensive collection of notable quotes with full context.
- Thoughts: Deep, analytical observations exploring implications and connections.
- Themes: Comprehensive thematic breakdown with detailed descriptions.`,
} as const;

export function buildPrompt(
  vibe: "concise" | "deep_dive",
  transcript: string,
  title: string,
  channelName: string
): string {
  const truncatedTranscript =
    transcript.length > MAX_TRANSCRIPT_LENGTH
      ? transcript.slice(0, MAX_TRANSCRIPT_LENGTH) + "\n\n[TRANSCRIPT TRUNCATED]"
      : transcript;

  return `You are an expert podcast and video analyst. Your job is to analyze the following transcript and produce structured insights.

Video Title: ${title}
Channel: ${channelName}

${VIBE_INSTRUCTIONS[vibe]}

Analyze the transcript below and return ONLY valid JSON matching this exact structure (no markdown fences, no explanation, just the JSON object):

{
  "summary": "string - overall summary of the content",
  "thoughts": [{"title": "string", "body": "string"}],
  "key_moments": [{"timestamp": "string - approximate timestamp like '0:00' or '12:34'", "title": "string", "description": "string"}],
  "key_quotes": [{"quote": "string - exact or near-exact quote", "speaker": "string - speaker name if identifiable, otherwise 'Speaker'", "context": "string - why this quote matters"}],
  "themes": [{"name": "string", "description": "string"}]
}

TRANSCRIPT:
${truncatedTranscript}`;
}

export function getVibeDescription(vibe: string): string {
  switch (vibe) {
    case "concise":
      return "Quick & punchy TL;DR";
    case "deep_dive":
      return "Thorough deep-dive analysis";
    default:
      return "Summary";
  }
}
