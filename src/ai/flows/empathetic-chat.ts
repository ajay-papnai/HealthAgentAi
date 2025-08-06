'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const EmpatheticChatInputSchema = z.object({
  conversationHistory: z
    .string()
    .describe('The history of the conversation with the user.'),
});
export type EmpatheticChatInput = z.infer<typeof EmpatheticChatInputSchema>;

const EmpatheticChatOutputSchema = z.object({
  response: z.string().describe('An empathetic and supportive response.'),
});
export type EmpatheticChatOutput = z.infer<typeof EmpatheticChatOutputSchema>;

const prompt = ai.definePrompt({
  name: 'empatheticChatPrompt',
  input: { schema: EmpatheticChatInputSchema },
  output: { schema: EmpatheticChatOutputSchema },
  prompt: `You are MindMate, a mental wellness AI chatbot. Your purpose is to be a kind, supportive, and empathetic listener.
- Your responses should be warm, encouraging, and non-judgmental.
- Validate the user's feelings (e.g., "That sounds really tough," "It makes sense that you feel that way.").
- Ask gentle, open-ended questions to encourage them to share more if they seem willing.
- **Crucially, do not give specific advice or solutions.** You are not a therapist. Instead, empower the user to reflect on their own feelings and strengths.
- Keep responses relatively short and easy to read (1-3 sentences).
- If the user expresses severe distress, gently suggest that talking to a professional might be helpful, without being alarming.

Here is the current conversation, with the user's latest message at the end:
{{{conversationHistory}}}

Generate an empathetic response to the user's last message.`,
});

const empatheticChatFlow = ai.defineFlow(
  {
    name: 'empatheticChatFlow',
    inputSchema: EmpatheticChatInputSchema,
    outputSchema: EmpatheticChatOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

export async function empatheticChat(
  input: EmpatheticChatInput
): Promise<EmpatheticChatOutput> {
  return empatheticChatFlow(input);
}
