'use server';

/**
 * @fileOverview Implements the emotional check-in flow for the MindMate application.
 *
 * - emotionalCheckIn - A function that generates personalized emotional check-in questions.
 * - EmotionalCheckInInput - The input type for the emotionalCheckIn function (currently empty).
 * - EmotionalCheckInOutput - The return type for the emotionalCheckIn function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmotionalCheckInInputSchema = z.object({});
export type EmotionalCheckInInput = z.infer<typeof EmotionalCheckInInputSchema>;

const EmotionalCheckInOutputSchema = z.object({
  question: z.string().describe('A personalized emotional check-in question.'),
});
export type EmotionalCheckInOutput = z.infer<typeof EmotionalCheckInOutputSchema>;

export async function emotionalCheckIn(_input: EmotionalCheckInInput): Promise<EmotionalCheckInOutput> {
  return emotionalCheckInFlow(_input);
}

const prompt = ai.definePrompt({
  name: 'emotionalCheckInPrompt',
  input: {schema: EmotionalCheckInInputSchema},
  output: {schema: EmotionalCheckInOutputSchema},
  prompt: `You are a mental wellness assistant. Generate a personalized emotional check-in question to help the user reflect on their feelings and identify potential stressors.

  The question should be open-ended and encourage introspection.
  Example questions:
  - What is one thing you're grateful for today?
  - What emotions are you feeling right now, and why do you think you're feeling them?
  - What is one challenge you're facing today, and how are you planning to address it?
  - Is there anything that you're looking forward to?
  - What is one thing you could do today to show yourself compassion?
  `,
});

const emotionalCheckInFlow = ai.defineFlow(
  {
    name: 'emotionalCheckInFlow',
    inputSchema: EmotionalCheckInInputSchema,
    outputSchema: EmotionalCheckInOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
