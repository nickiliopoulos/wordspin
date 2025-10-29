import { generateDailyWord } from '@/ai/flows/generate-daily-word';
import { WordWiseGame } from '@/components/game/word-wise-game';

// This ensures a new word is generated on each visit without caching.
export const dynamic = 'force-dynamic';

export default async function Home() {
  // A new word is generated on each page load. In a real-world scenario,
  // this would be fetched from a database and be the same for all users for a given day.
  const { word } = await generateDailyWord();

  return (
    <div className="bg-background text-foreground w-full min-h-screen">
      <WordWiseGame solution={word.toLowerCase()} />
    </div>
  );
}
