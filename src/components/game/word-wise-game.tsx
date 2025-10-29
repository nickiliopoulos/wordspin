'use client';

import { useState, useEffect, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useGameStats } from '@/hooks/use-game-stats';
import { computeGuess } from '@/lib/game-logic';
import { MAX_GUESSES, WORD_LENGTH } from '@/lib/constants';
import type { LetterStatus } from '@/lib/types';
import { Header } from './header';
import { GameBoard } from './game-board';
import { Keyboard } from './keyboard';
import { HelpModal } from './help-modal';
import { StatsModal } from './stats-modal';
import { EndGameModal } from './end-game-modal';

type GameState = 'PLAYING' | 'WON' | 'LOST';

export function WordWiseGame({ solution }: { solution: string }) {
  const { toast } = useToast();
  const { stats, updateStats } = useGameStats();

  const [guesses, setGuesses] = useState<string[]>([]);
  const [statuses, setStatuses] = useState<LetterStatus[][]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [gameState, setGameState] = useState<GameState>('PLAYING');
  const [keyboardLetterStatuses, setKeyboardLetterStatuses] = useState<{ [key: string]: LetterStatus }>({});
  const [correctLettersWithPosition, setCorrectLettersWithPosition] = useState<(string|null)[]>(Array(WORD_LENGTH).fill(null));

  const [isHelpModalOpen, setHelpModalOpen] = useState(false);
  const [isStatsModalOpen, setStatsModalOpen] = useState(false);
  const [isEndGameModalOpen, setEndGameModalOpen] = useState(false);
  const [isShakingRow, setShakingRow] = useState(false);

  const handleSubmitGuess = useCallback(() => {
    if (gameState !== 'PLAYING') return;

    if (currentGuess.length !== WORD_LENGTH) {
      setShakingRow(true);
      setTimeout(() => setShakingRow(false), 600);
      toast({
        variant: 'destructive',
        description: 'Not enough letters',
      });
      return;
    }
    
    const newGuesses = [...guesses, currentGuess];
    setGuesses(newGuesses);
    
    const newStatuses = computeGuess(currentGuess, solution);
    setStatuses(prev => [...prev, newStatuses]);

    // Update keyboard statuses
    const newKeyboardStatuses = { ...keyboardLetterStatuses };
    currentGuess.split('').forEach((letter, index) => {
        const status = newStatuses[index];
        const currentStatus = newKeyboardStatuses[letter];
        if (currentStatus !== 'correct') { // Don't downgrade from correct
            if (status === 'correct' || currentStatus !== 'present') {
                newKeyboardStatuses[letter] = status;
            }
        }
    });
    setKeyboardLetterStatuses(newKeyboardStatuses);

    // Update known correct letters for hints
    const newCorrectLetters = [...correctLettersWithPosition];
    currentGuess.split('').forEach((letter, index) => {
        if (newStatuses[index] === 'correct') {
            newCorrectLetters[index] = letter;
        }
    });
    setCorrectLettersWithPosition(newCorrectLetters);

    setCurrentGuess('');
    
    // Check for win/loss
    if (currentGuess === solution) {
      setGameState('WON');
      updateStats(true, newGuesses.length);
      setTimeout(() => setEndGameModalOpen(true), (WORD_LENGTH * 100) + 500);
    } else if (newGuesses.length === MAX_GUESSES) {
      setGameState('LOST');
      updateStats(false, newGuesses.length);
      setTimeout(() => setEndGameModalOpen(true), (WORD_LENGTH * 100) + 500);
    }
  }, [currentGuess, guesses, gameState, solution, toast, updateStats, keyboardLetterStatuses, correctLettersWithPosition]);

  const handleKeyPress = useCallback((key: string) => {
    if (gameState !== 'PLAYING') return;
    
    if (key === 'enter') {
      handleSubmitGuess();
      return;
    }
    if (key === 'backspace') {
      setCurrentGuess((prev) => prev.slice(0, -1));
      return;
    }
    if (currentGuess.length < WORD_LENGTH && /^[a-z]$/.test(key)) {
      setCurrentGuess((prev) => prev + key);
    }
  }, [currentGuess, gameState, handleSubmitGuess]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (key === 'enter' || key === 'backspace') {
        e.preventDefault();
        handleKeyPress(key);
      }
      if (key >= 'a' && key <= 'z') {
        e.preventDefault();
        handleKeyPress(key);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyPress]);

  const currentRowIndex = guesses.length;

  return (
    <div className="flex flex-col h-full max-h-[100dvh] w-full">
      <Header
        onHelpClick={() => setHelpModalOpen(true)}
        onStatsClick={() => setStatsModalOpen(true)}
        guesses={guesses}
        keyboardLetterStatuses={keyboardLetterStatuses}
        correctLettersWithPosition={correctLettersWithPosition}
      />
      <main className="flex-1 flex flex-col items-center justify-center gap-4 py-4">
        <GameBoard
          guesses={guesses}
          statuses={statuses}
          currentGuess={currentGuess}
          currentRowIndex={currentRowIndex}
          isShakingRow={isShakingRow}
        />
      </main>
      <Keyboard onKeyPress={handleKeyPress} letterStatuses={keyboardLetterStatuses} />

      <HelpModal isOpen={isHelpModalOpen} onClose={() => setHelpModalOpen(false)} />
      <StatsModal isOpen={isStatsModalOpen} onClose={() => setStatsModalOpen(false)} stats={stats} />
      <EndGameModal 
        isOpen={isEndGameModalOpen}
        onClose={() => setEndGameModalOpen(false)}
        gameState={gameState}
        solution={solution}
      />
    </div>
  );
}
