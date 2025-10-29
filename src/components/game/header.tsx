'use client';

import { HelpCircle, BarChart2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HintProvider } from './hint-provider';
import type { LetterStatus } from '@/lib/types';

type HeaderProps = {
  onHelpClick: () => void;
  onStatsClick: () => void;
  guesses: string[];
  keyboardLetterStatuses: { [key: string]: LetterStatus };
  correctLettersWithPosition: (string | null)[];
};

export function Header({ onHelpClick, onStatsClick, ...hintProps }: HeaderProps) {
  return (
    <header className="flex items-center justify-between w-full max-w-lg mx-auto p-4 border-b-2">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={onHelpClick} aria-label="How to play">
          <HelpCircle />
        </Button>
      </div>
      <h1 className="text-4xl font-extrabold tracking-wider uppercase">
        Lexi Clues
      </h1>
      <div className="flex items-center gap-2">
        <HintProvider {...hintProps} />
        <Button variant="ghost" size="icon" onClick={onStatsClick} aria-label="View statistics">
          <BarChart2 />
        </Button>
      </div>
    </header>
  );
}
