'use client';

import { cn } from '@/lib/utils';
import { Delete, CornerDownLeft } from 'lucide-react';
import type { LetterStatus } from '@/lib/types';

type KeyboardProps = {
  onKeyPress: (key: string) => void;
  letterStatuses: { [key: string]: LetterStatus };
};

const Key = ({
  char,
  status,
  onClick,
  className,
  children,
}: {
  char: string;
  status?: LetterStatus;
  onClick: (key: string) => void;
  className?: string;
  children?: React.ReactNode;
}) => {
  const statusClasses = {
    correct: 'bg-correct text-primary-foreground',
    present: 'bg-present text-accent-foreground',
    absent: 'bg-absent text-primary-foreground opacity-60',
  };

  return (
    <button
      onClick={() => onClick(char)}
      className={cn(
        'flex items-center justify-center h-12 sm:h-14 rounded-md font-bold uppercase transition-colors duration-300',
        'bg-secondary hover:bg-muted focus:bg-muted focus:outline-none focus:ring-2 focus:ring-primary',
        status && statusClasses[status],
        className
      )}
    >
      {children || char}
    </button>
  );
};

export function Keyboard({ onKeyPress, letterStatuses }: KeyboardProps) {
  const keys = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'enter'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm', 'backspace'],
  ];

  return (
    <div className="w-full max-w-lg mx-auto space-y-1.5 p-2 sm:p-4">
      {keys.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-1.5">
          {row.map((key) => {
            if (key === 'enter') {
              return (
                <Key
                  key={key}
                  char={key}
                  onClick={onKeyPress}
                  className="px-3 sm:px-4 flex-[1.5] text-xs gap-1"
                >
                  <CornerDownLeft size={16} />
                  ENTER
                </Key>
              );
            }
            if (key === 'backspace') {
              return (
                <Key
                  key={key}
                  char={key}
                  onClick={onKeyPress}
                  className="px-3 sm:px-4 flex-[1.5] text-xs gap-1"
                >
                  <Delete size={20} />
                  DELETE
                </Key>
              );
            }
            return (
              <Key
                key={key}
                char={key}
                status={letterStatuses[key]}
                onClick={onKeyPress}
                className="flex-1"
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
