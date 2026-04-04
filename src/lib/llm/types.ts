import { z } from "zod";

export const LLMOutputSchema = z.object({
  summary: z.string(),
  thoughts: z.array(
    z.object({
      title: z.string(),
      body: z.string(),
    })
  ),
  key_moments: z.array(
    z.object({
      timestamp: z.string(),
      title: z.string(),
      description: z.string(),
    })
  ),
  key_quotes: z.array(
    z.object({
      quote: z.string(),
      speaker: z.string(),
      context: z.string(),
    })
  ),
  themes: z.array(
    z.object({
      name: z.string(),
      description: z.string(),
    })
  ),
});

export type LLMOutput = z.infer<typeof LLMOutputSchema>;
