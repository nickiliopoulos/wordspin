'use client';

import type { LetterStatus } from '@/lib/types';
import { MAX_GUESSES } from '@/lib/constants';
import { GameRow } from './game-row';

type GameBoardProps = {
  guesses: string[];
  statuses: LetterStatus[][];
  currentGuess: string;
  currentRowIndex: number;
  isShakingRow: boolean;
  correctLettersWithPosition: (string|null)[];
  gameState: 'PLAYING' | 'WON' | 'LOST';
};

export function GameBoard({ guesses, statuses, currentGuess, currentRowIndex, isShakingRow, correctLettersWithPosition, gameState }: GameBoardProps) {
  const rows = Array.from({ length: MAX_GUESSES });

  return (
    <div className="grid grid-rows-6 gap-1 w-full max-w-[260px] sm:max-w-[340px] mx-auto">
      {rows.map((_, i) => (
        <GameRow
          key={i}
          guess={i === currentRowIndex ? currentGuess : guesses[i]}
          statuses={statuses[i]}
          isSubmitted={i < currentRowIndex}
          isCurrent={i === currentRowIndex && gameState === 'PLAYING'}
          isShaking={isShakingRow && i === currentRowIndex}
          correctLettersWithPosition={correctLettersWithPosition}
        />
      ))}
    </div>
  );
}
