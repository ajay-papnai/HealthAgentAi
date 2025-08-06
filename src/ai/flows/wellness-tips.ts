'use server';

/**
 * @fileOverview Provides gentle mental wellness tips and techniques for stress reduction based on the conversation.
 *
 * - getWellnessTip - A function that returns a wellness tip based on the conversation history.
 * - WellnessTipInput - The input type for the getWellnessTip function.
 * - WellnessTipOutput - The return type for the getWellnessTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WellnessTipInputSchema = z.object({
  conversationHistory: z
    .string()
    .describe('The history of the conversation with the user.'),
});
export type WellnessTipInput = z.infer<typeof WellnessTipInputSchema>;

const WellnessTipOutputSchema = z.object({
  tip: z.string().describe('A mental wellness tip or technique.'),
  shouldGiveTip: z
    .boolean()
    .describe(
      'Whether the AI should give the tip based on the conversation context.'
    ),
});
export type WellnessTipOutput = z.infer<typeof WellnessTipOutputSchema>;

export async function getWellnessTip(
  input: WellnessTipInput
): Promise<WellnessTipOutput> {
  return wellnessTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'wellnessTipPrompt',
  input: {schema: WellnessTipInputSchema},
  output: {schema: WellnessTipOutputSchema},
  prompt: `You are a mental wellness assistant. Your goal is to provide gentle mental wellness tips and techniques for stress reduction based on the conversation history.

Determine whether to offer a tip based on the user's current emotional state and the overall context of the conversation. If the conversation indicates the user is stressed, anxious, or expressing negative emotions, consider offering a relevant tip. If the user is already in a positive mood, or if a tip was recently provided, it may be best to refrain from offering another one.

Conversation History: {{{conversationHistory}}}

Output in JSON format.  Make sure the "shouldGiveTip" field is a boolean.
`,
});

const wellnessTipFlow = ai.defineFlow(
  {
    name: 'wellnessTipFlow',
    inputSchema: WellnessTipInputSchema,
    outputSchema: WellnessTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
