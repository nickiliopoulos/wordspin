'use client';

import { HelpCircle, BarChart2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HintProvider } from './hint-provider';
import { ThemeToggle } from '@/components/theme-toggle';
import type { LetterStatus } from '@/lib/types';

type HeaderProps = {
  onHelpClick: () => void;
  onStatsClick: () => void;
  guesses: string[];
  keyboardLetterStatuses: { [key: string]: LetterStatus };
  correctLettersWithPosition: (string | null)[];
  timeLeft: number;
};

export function Header({ onHelpClick, onStatsClick, timeLeft, ...hintProps }: HeaderProps) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <header className="flex items-center justify-between w-full max-w-lg mx-auto border-b">
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm" onClick={onHelpClick} aria-label="How to play">
          <HelpCircle size={20} />
        </Button>
        <HintProvider {...hintProps} />
      </div>
      <div className="flex flex-col items-center">
        <h1 className="text-md sm:text-2xl font-extrabold tracking-wider uppercase">
          WORD SPIN!
        </h1>
        <div className="text-xl font-mono">
          {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
        </div>
      </div>
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm" onClick={onStatsClick} aria-label="View statistics">
          <BarChart2 size={20} />
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
