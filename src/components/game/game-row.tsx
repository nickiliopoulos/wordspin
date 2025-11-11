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
        let letter: string | undefined = guess?.[i];
        let status: LetterStatus = 'empty';

        if (isSubmitted) {
          status = statuses?.[i] ?? 'empty';
        } else if (isCurrent) {
          if (letter) {
            status = 'typing';
          } else if (correctLettersWithPosition[i]) {
            letter = correctLettersWithPosition[i] ?? undefined;
            status = 'correct';
          }
        }
        
        const isFlipped = (isSubmitted && !!statuses) || status === 'correct';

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
