'use client';

import { useState } from 'react';
import { Lightbulb } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { suggestHelpfulWords } from '@/app/actions';
import type { LetterStatus } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';

type HintProviderProps = {
  guesses: string[];
  keyboardLetterStatuses: { [key: string]: LetterStatus };
  correctLettersWithPosition: (string | null)[];
};

export function HintProvider({ guesses, keyboardLetterStatuses, correctLettersWithPosition }: HintProviderProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);

  const getHints = async () => {
    setIsLoading(true);
    setSuggestions([]);

    const presentLetters = Object.entries(keyboardLetterStatuses)
      .filter(([, status]) => status === 'present')
      .map(([letter]) => letter);
    const absentLetters = Object.entries(keyboardLetterStatuses)
      .filter(([, status]) => status === 'absent')
      .map(([letter]) => letter);
    const correctLetters = correctLettersWithPosition.map(l => l || '_');

    const result = await suggestHelpfulWords({
      guesses,
      correctLetters,
      presentLetters,
      absentLetters,
    });
    
    setSuggestions(result.suggestions);
    setIsLoading(false);
  };

  const handleOpenChange = (open: boolean) => {
    setPopoverOpen(open);
    if (open) {
      getHints();
    }
  }

  return (
    <Popover open={popoverOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Get a hint">
          <Lightbulb />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Helpful Suggestions</h4>
            <p className="text-sm text-muted-foreground">
              Based on your guesses, here are some words to try.
            </p>
          </div>
          <div className="grid gap-2">
            {isLoading && Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-8 w-full" />)}
            {!isLoading && suggestions.length > 0 && (
              <ul className="grid grid-cols-2 gap-2 text-center">
                {suggestions.slice(0, 4).map((word, index) => (
                  <li key={index} className="p-2 rounded-md bg-muted font-mono tracking-widest text-sm">
                    {word.toUpperCase()}
                  </li>
                ))}
              </ul>
            )}
            {!isLoading && suggestions.length === 0 && (
                <p className="text-sm text-muted-foreground text-center">Couldn't generate suggestions. Try another guess!</p>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
