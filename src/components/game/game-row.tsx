'use client';

import { cn } from '@/lib/utils';
import type { LetterStatus } from '@/lib/types';
import { WORD_LENGTH } from '@/lib/constants';
import { GameTile } from './game-tile';

type GameRowProps = {
  guess?: string;
  statuses?: LetterStatus[];
  isSubmitted: boolean;
  isCurrent?: boolean;
  isShaking?: boolean;
};

export function GameRow({ guess = '', statuses = [], isSubmitted, isCurrent = false, isShaking = false }: GameRowProps) {
  const tiles = Array.from({ length: WORD_LENGTH });

  return (
    <div
      className={cn(
        'grid grid-cols-5 gap-1.5',
        isShaking && 'animate-shake'
      )}
    >
      {tiles.map((_, i) => {
        const letter = guess[i];
        const currentStatus = statuses[i];
        
        const status: LetterStatus = isCurrent && !isSubmitted && letter ? 'typing' : currentStatus || 'empty';

        return (
          <div key={i} className="aspect-square">
            <GameTile
              letter={letter}
              status={status}
              isFlipped={isSubmitted}
              animationDelay={`${i * 100}ms`}
            />
          </div>
        );
      })}
    </div>
  );
}
