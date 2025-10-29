'use server';

/**
 * @fileOverview Provides word suggestions to the user based on their previous guesses.
 *
 * - suggestHelpfulWords - A function that suggests helpful words based on previous guesses.
 * - SuggestHelpfulWordsInput - The input type for the suggestHelpfulWords function.
 * - SuggestHelpfulWordsOutput - The return type for the suggestHelpfulWords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestHelpfulWordsInputSchema = z.object({
  guesses: z
    .array(z.string())
    .describe('An array of the user\'s previous guesses.'),
  correctLetters: z
    .array(z.string())
    .describe('Letters that are correct in the word.'),
  presentLetters: z
    .array(z.string())
    .describe('Letters that are in the word, but in the wrong position.'),
  absentLetters: z
    .array(z.string())
    .describe('Letters that are not in the word.'),
});
export type SuggestHelpfulWordsInput = z.infer<typeof SuggestHelpfulWordsInputSchema>;

const SuggestHelpfulWordsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('Suggested words based on the user\'s previous guesses.'),
});
export type SuggestHelpfulWordsOutput = z.infer<typeof SuggestHelpfulWordsOutputSchema>;

export async function suggestHelpfulWords(
  input: SuggestHelpfulWordsInput
): Promise<SuggestHelpfulWordsOutput> {
  return suggestHelpfulWordsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestHelpfulWordsPrompt',
  input: {schema: SuggestHelpfulWordsInputSchema},
  output: {schema: SuggestHelpfulWordsOutputSchema},
  prompt: `You are a word game helper. Given the user\'s previous guesses,
  correct letters (with positions), present letters (in the word but wrong position), and absent letters,
  suggest 5 valid five-letter words that would be helpful for the user to guess next.

  Previous Guesses: {{guesses}}
  Correct Letters: {{correctLetters}}
  Present Letters: {{presentLetters}}
  Absent Letters: {{absentLetters}}`,
});

const suggestHelpfulWordsFlow = ai.defineFlow(
  {
    name: 'suggestHelpfulWordsFlow',
    inputSchema: SuggestHelpfulWordsInputSchema,
    outputSchema: SuggestHelpfulWordsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
