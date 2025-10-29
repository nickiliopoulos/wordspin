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
};

export function GameBoard({ guesses, statuses, currentGuess, currentRowIndex, isShakingRow }: GameBoardProps) {
  const rows = Array.from({ length: MAX_GUESSES });

  return (
    <div className="grid grid-rows-6 gap-1.5 w-full max-w-[350px] mx-auto">
      {rows.map((_, i) => (
        <GameRow
          key={i}
          guess={i === currentRowIndex ? currentGuess : guesses[i]}
          statuses={statuses[i]}
          isSubmitted={i < currentRowIndex}
          isCurrent={i === currentRowIndex}
          isShaking={isShakingRow && i === currentRowIndex}
        />
      ))}
    </div>
  );
}
