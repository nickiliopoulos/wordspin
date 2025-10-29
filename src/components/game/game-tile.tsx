'use client';

import { cn } from '@/lib/utils';
import type { LetterStatus } from '@/lib/types';

type GameTileProps = {
  letter?: string;
  status: LetterStatus;
  isFlipped: boolean;
  animationDelay: string;
};

export function GameTile({ letter, status, isFlipped, animationDelay }: GameTileProps) {
  const tileStyles = {
    empty: 'border-border',
    typing: 'border-border animate-pulse',
    correct: 'bg-correct border-correct text-primary-foreground',
    present: 'bg-present border-present text-accent-foreground',
    absent: 'bg-absent border-absent text-primary-foreground',
    current: 'border-current',
  };

  const frontFaceClasses = cn(
    'border-2',
    tileStyles[status]
  );

  const backFaceClasses = cn(
    tileStyles[status === 'typing' || status === 'empty' || status === 'current' ? 'absent' : status]
  );
  
  return (
    <div className="perspective w-full h-full">
      <div
        className={cn(
          'relative w-full h-full transform-style-3d transition-transform duration-700',
          isFlipped && 'rotate-y-180'
        )}
        style={{ transitionDelay: animationDelay }}
      >
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-center rounded-md backface-hidden',
            'text-lg sm:text-2xl font-bold uppercase',
            frontFaceClasses
          )}
        >
          {letter}
        </div>
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-center rounded-md backface-hidden rotate-y-180',
            'text-lg sm:text-2xl font-bold uppercase',
            backFaceClasses
          )}
        >
          {letter}
        </div>
      </div>
    </div>
  );
}
