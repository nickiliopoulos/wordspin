'use client';

import { useState, useEffect, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useGameStats } from '@/hooks/use-game-stats';
import { useScore } from '@/hooks/use-score';
import { useCoins } from '@/hooks/use-coins';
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
const GAME_DURATION = 180; // 3 minutes

export function WordWiseGame({ solution }: { solution: string }) {
  const { toast } = useToast();
  const { stats, updateStats } = useGameStats();
  const { score, updateScore } = useScore();
  const { coins, updateCoins } = useCoins();

  const [guesses, setGuesses] = useState<string[]>([]);
  const [statuses, setStatuses] = useState<LetterStatus[][]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [gameState, setGameState] = useState<GameState>('PLAYING');
  const [keyboardLetterStatuses, setKeyboardLetterStatuses] = useState<{ [key: string]: LetterStatus }>({});
  const [correctLettersWithPosition, setCorrectLettersWithPosition] = useState<(string|null)[]>(Array(WORD_LENGTH).fill(null));
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [timeTaken, setTimeTaken] = useState<number | null>(null);
  const [pointsEarned, setPointsEarned] = useState<number | null>(null);
  const [coinsEarned, setCoinsEarned] = useState<number | null>(null);
  const [timerActive, setTimerActive] = useState(false);

  const [isHelpModalOpen, setHelpModalOpen] = useState(false);
  const [isStatsModalOpen, setStatsModalOpen] = useState(false);
  const [isEndGameModalOpen, setEndGameModalOpen] = useState(false);
  const [isShakingRow, setShakingRow] = useState(false);

  useEffect(() => {
    if (gameState === 'PLAYING' && timerActive) {
      const timer = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            clearInterval(timer);
            setGameState('LOST');
            updateStats(false, guesses.length);
            setTimeout(() => setEndGameModalOpen(true), 500);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameState, timerActive, guesses.length, updateStats]);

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
    
    // Start the timer on the first guess
    if (!timerActive) {
      setTimerActive(true);
    }

    const newGuesses = [...guesses, currentGuess];
    setGuesses(newGuesses);
    
    const newStatuses = computeGuess(currentGuess, solution);
    setStatuses(prev => [...prev, newStatuses]);

    const newKeyboardStatuses = { ...keyboardLetterStatuses };
    currentGuess.split('').forEach((letter, index) => {
        const status = newStatuses[index];
        const currentStatus = newKeyboardStatuses[letter];
        if (currentStatus !== 'correct') {
            if (status === 'correct' || currentStatus !== 'present') {
                newKeyboardStatuses[letter] = status;
            }
        }
    });
    setKeyboardLetterStatuses(newKeyboardStatuses);

    const newCorrectLetters = [...correctLettersWithPosition];
    currentGuess.split('').forEach((letter, index) => {
        if (newStatuses[index] === 'correct') {
            newCorrectLetters[index] = letter;
        }
    });
    setCorrectLettersWithPosition(newCorrectLetters);

    setCurrentGuess('');
    
    if (currentGuess === solution) {
      const time = GAME_DURATION - timeLeft;
      setTimeTaken(time);
      
      const points = timeLeft * (MAX_GUESSES + 1 - newGuesses.length);
      setPointsEarned(points);
      updateScore(points);

      const numCoins = MAX_GUESSES + 1 - newGuesses.length;
      setCoinsEarned(numCoins);
      updateCoins(numCoins);

      setGameState('WON');
      updateStats(true, newGuesses.length);
      setTimeout(() => setEndGameModalOpen(true), (WORD_LENGTH * 100) + 500);
      return;
    } else if (newGuesses.length === MAX_GUESSES) {
      setGameState('LOST');
      updateStats(false, newGuesses.length);
      setTimeout(() => setEndGameModalOpen(true), (WORD_LENGTH * 100) + 500);
    }
  }, [currentGuess, guesses, gameState, solution, toast, updateStats, keyboardLetterStatuses, correctLettersWithPosition, timeLeft, updateScore, updateCoins, timerActive]);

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
        timeLeft={timeLeft}
      />
       <div className="w-full max-w-lg mx-auto flex justify-end pr-2 gap-4">
        <div><span className="font-bold">🚨 Score:</span> {score}</div>
        <div><span className="font-bold">🪙 Coins:</span> {coins}</div>
      </div>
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
          timeTaken={timeTaken}
          pointsEarned={pointsEarned}
          coinsEarned={coinsEarned}
        />
      )}
    </div>
  );
}
