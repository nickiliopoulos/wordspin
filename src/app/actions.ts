'use server';

import {
  suggestHelpfulWords as suggestHelpfulWordsFlow,
  type SuggestHelpfulWordsInput,
} from '@/ai/flows/suggest-helpful-words';
import { generateSolution } from '@/lib/game-logic';

// This server action is a wrapper around the Genkit flow to provide helpful word suggestions.
export async function suggestHelpfulWords(input: SuggestHelpfulWordsInput) {
  try {
    return await suggestHelpfulWordsFlow(input);
  } catch (error) {
    console.error('Error suggesting helpful words:', error);
    // In a real app, you might want more robust error handling,
    // but for now, we'll return an empty array on failure.
    return { suggestions: [] };
  }
}

export async function generate() {
  const word = generateSolution();
  return { word };
}
