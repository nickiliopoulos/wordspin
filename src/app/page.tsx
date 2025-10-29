'use client';

import { WordWiseGame } from '@/components/game/word-wise-game';
import { Toaster } from '@/components/ui/toaster';
import { useEffect, useState } from 'react';
import { generate } from './actions';

export default function Home() {
  const [solution, setSolution] = useState('');

  useEffect(() => {
    const getWord = async () => {
      const { word } = await generate();
      setSolution(word);
    };
    getWord();
  }, []);

  return (
    <main className="flex flex-col h-full max-h-[100dvh] w-full items-center justify-between p-2">
      {solution && <WordWiseGame solution={solution} />}
      <Toaster />
    </main>
  );
}
