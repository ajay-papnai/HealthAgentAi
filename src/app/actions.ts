'use server';

import { emotionalCheckIn } from '@/ai/flows/emotional-check-in';
import { empatheticChat } from '@/ai/flows/empathetic-chat';
import { getWellnessTip } from '@/ai/flows/wellness-tips';
import type { Message } from '@/lib/types';

export async function getInitialQuestion(): Promise<Message> {
  try {
    const { question } = await emotionalCheckIn({});
    return {
      id: crypto.randomUUID(),
      role: 'assistant',
      content:
        "Hi! I'm Mindful AI, your personal space for reflection. To start, let's check in with a gentle question.\n\n" +
        question,
    };
  } catch (error) {
    console.error('Error getting initial question:', error);
    return {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: "Hello! How are you feeling today?",
    };
  }
}

export async function getAiResponse(history: Message[]): Promise<{
  success: boolean;
  responses?: Message[];
  error?: string;
}> {
  const conversationHistory = history
    .map((m) => `${m.role}: ${m.content}`)
    .join('\n');

  try {
    const [chatResult, tipResult] = await Promise.all([
      empatheticChat({ conversationHistory }),
      getWellnessTip({ conversationHistory }),
    ]);

    const responses: Message[] = [];

    if (chatResult.response) {
      responses.push({
        id: crypto.randomUUID(),
        role: 'assistant',
        content: chatResult.response,
      });
    }

    if (tipResult.shouldGiveTip && tipResult.tip) {
      // Add a small delay for the tip to appear more naturally
      await new Promise(resolve => setTimeout(resolve, 700));
      responses.push({
        id: crypto.randomUUID(),
        role: 'assistant',
        content: tipResult.tip,
        isTip: true,
      });
    }

    // If no response could be generated, provide a fallback
    if (responses.length === 0) {
      responses.push({
        id: crypto.randomUUID(),
        role: 'assistant',
        content: "Thank you for sharing. Can you tell me more about that?",
      });
    }

    return { success: true, responses };
  } catch (error) {
    console.error('Error in getAiResponse:', error);
    return {
      success: false,
      error: 'An error occurred while getting the AI response.',
    };
  }
}
