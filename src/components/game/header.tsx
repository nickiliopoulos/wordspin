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
};

export function Header({ onHelpClick, onStatsClick, ...hintProps }: HeaderProps) {
  return (
    <header className="flex items-center justify-between w-full max-w-lg mx-auto border-b">
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm" onClick={onHelpClick} aria-label="How to play">
          <HelpCircle size={20} />
        </Button>
        <HintProvider {...hintProps} />
      </div>
      <h1 className="text-md sm:text-2xl font-extrabold tracking-wider uppercase">
        WORD SPIN!
      </h1>
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm" onClick={onStatsClick} aria-label="View statistics">
          <BarChart2 size={20} />
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
