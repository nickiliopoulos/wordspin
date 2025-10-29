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

  useEffect(() => {
    const lastLetter = solution[WORD_LENGTH - 1];
    
    // Reveal the last letter to the player
    const newCorrectLetters = Array(WORD_LENGTH).fill(null);
    newCorrectLetters[WORD_LENGTH - 1] = lastLetter;
    setCorrectLettersWithPosition(newCorrectLetters);

    // Update keyboard status for the revealed letter
    setKeyboardLetterStatuses({ [lastLetter]: 'correct' });
  }, [solution]);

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
      return;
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
    <div className="w-full h-full flex flex-col justify-between">
      <Header
        onHelpClick={() => setHelpModalOpen(true)}
        onStatsClick={() => setStatsModalOpen(true)}
        guesses={guesses}
        keyboardLetterStatuses={keyboardLetterStatuses}
        correctLettersWithPosition={correctLettersWithPosition}
      />
      <main className="flex flex-col items-center gap-4 my-4">
        <GameBoard
          guesses={guesses}
          statuses={statuses}
          currentGuess={currentGuess}
          currentRowIndex={currentRowIndex}
          isShakingRow={isShakingRow}
          correctLettersWithPosition={correctLettersWithPosition}
          gameState={gameState}
        />
      </main>
      <Keyboard onKeyPress={handleKeyPress} letterStatuses={keyboardLetterStatuses} />

      <HelpModal isOpen={isHelpModalOpen} onClose={() => setHelpModalOpen(false)} />
      <StatsModal isOpen={isStatsModalOpen} onClose={() => setStatsModalOpen(false)} stats={stats} />
      {gameState !== 'PLAYING' && (
        <EndGameModal 
          isOpen={isEndGameModalOpen}
          onClose={() => setEndGameModalOpen(false)}
          gameState={gameState}
          solution={solution}
          guesses={guesses}
          statuses={statuses}
        />
      )}
    </div>
  );
}
