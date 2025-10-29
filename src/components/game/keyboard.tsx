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
  const statusClasses: Record<LetterStatus, string> = {
    correct: 'bg-correct text-black',
    present: 'bg-present text-black',
    absent: 'bg-absent text-black dark:text-primary-foreground',
    empty: 'bg-secondary text-black dark:text-primary-foreground',
    typing: 'bg-secondary text-black dark:text-primary-foreground',
    current: 'bg-current text-black',
  };

  return (
    <button
      onClick={() => onClick(char)}
      className={cn(
        'flex items-center justify-center h-9 sm:h-10 rounded-md font-bold uppercase transition-colors duration-300',
        'bg-secondary text-black dark:text-primary-foreground hover:bg-muted focus:bg-muted focus:outline-none focus:ring-2 focus:ring-primary',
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
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'backspace'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm', 'enter'],
  ];

  return (
    <div className="w-full max-w-lg mx-auto space-y-1 p-1 sm:p-2">
      {keys.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-1">
          {rowIndex === 1 && <div className="flex-[0.5]" />} 
          {row.map((key) => {
            if (key === 'enter') {
              return (
                <Key
                  key={key}
                  char={key}
                  onClick={onKeyPress}
                  className="px-2 sm:px-3 flex-[1.5] text-xs gap-1"
                >
                  <CornerDownLeft size={14} />
                  <span className="hidden sm:inline">ENTER</span>
                </Key>
              );
            }
            if (key === 'backspace') {
              return (
                <Key
                  key={key}
                  char={key}
                  onClick={onKeyPress}
                  className="px-2 sm:px-3 flex-[1.5] text-xs gap-1"
                >
                  <Delete size={18} />
                  <span className="hidden sm:inline">DELETE</span>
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
          {rowIndex === 1 && <div className="flex-[0.5]" />}
        </div>
      ))}
    </div>
  );
}
