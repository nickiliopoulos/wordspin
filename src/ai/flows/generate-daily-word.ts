'use server';

/**
 * @fileOverview This flow generates a new, random five-letter word each day.
 *
 * - generateDailyWord - A function that generates the daily word.
 * - GenerateDailyWordOutput - The return type for the generateDailyWord function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDailyWordOutputSchema = z.object({
  word: z.string().length(5).describe('A five-letter word for the day.'),
});
export type GenerateDailyWordOutput = z.infer<typeof GenerateDailyWordOutputSchema>;

export async function generateDailyWord(): Promise<GenerateDailyWordOutput> {
  return generateDailyWordFlow();
}

const prompt = ai.definePrompt({
  name: 'generateDailyWordPrompt',
  output: {schema: GenerateDailyWordOutputSchema},
  prompt: `Generate a random five-letter word. Return the word in all lowercase.`,
});

const generateDailyWordFlow = ai.defineFlow(
  {
    name: 'generateDailyWordFlow',
    outputSchema: GenerateDailyWordOutputSchema,
  },
  async () => {
    const {output} = await prompt({});
    return output!;
  }
);
