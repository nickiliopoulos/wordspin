'use client';

import { cn } from '@/lib/utils';
import { WORD_LENGTH } from '@/lib/constants';
import type { LetterStatus } from '@/lib/types';
import { GameTile } from './game-tile';

type GameRowProps = {
  guess: string;
  statuses?: LetterStatus[];
  isSubmitted: boolean;
  isCurrent: boolean;
  isShaking: boolean;
  correctLettersWithPosition: (string|null)[];
};

export function GameRow({ guess, statuses, isSubmitted, isCurrent, isShaking, correctLettersWithPosition }: GameRowProps) {
  const tiles = Array.from({ length: WORD_LENGTH });

  return (
    <div className={cn(
      'grid grid-cols-5 gap-1 w-full',
      isShaking && 'animate-shake'
    )}>
      {tiles.map((_, i) => {
        const letter = isCurrent ? correctLettersWithPosition[i] || (guess ? guess[i] : undefined) : (guess ? guess[i] : undefined);
        const status = statuses
          ? statuses[i]
          : isCurrent
            ? correctLettersWithPosition[i]
              ? 'correct'
              : guess.length > i
                ? 'typing'
                : 'empty'
            : 'empty';
        const isFlipped = (isSubmitted && !!statuses) || (isCurrent && !!correctLettersWithPosition[i]);

        return (
          <div key={i} className="aspect-square">
            <GameTile 
              letter={letter}
              status={status}
              isFlipped={isFlipped}
              animationDelay={`${i * 100}ms`}
            />
          </div>
        );
      })}
    </div>
  );
}
