'use client';

import { useState, useEffect, useCallback } from 'react';
import type { GameStats } from '@/lib/types';
import { STATS_KEY, MAX_GUESSES } from '@/lib/constants';

const getInitialStats = (): GameStats => {
  const defaultStats = {
    gamesPlayed: 0,
    wins: 0,
    currentStreak: 0,
    maxStreak: 0,
    guessDistribution: Object.fromEntries(
      Array.from({ length: MAX_GUESSES }, (_, i) => [i + 1, 0])
    ),
  };

  if (typeof window === 'undefined') {
    return defaultStats;
  }
  try {
    const statsJson = localStorage.getItem(STATS_KEY);
    return statsJson ? JSON.parse(statsJson) : defaultStats;
  } catch (error) {
    console.error('Error parsing stats from localStorage', error);
    return defaultStats;
  }
};

export function useGameStats() {
  const [stats, setStats] = useState<GameStats>(getInitialStats());

  useEffect(() => {
    // This effect runs on the client after hydration to ensure state is in sync with localStorage.
    setStats(getInitialStats());
  }, []);

  const updateStats = useCallback((hasWon: boolean, guessCount: number) => {
    setStats((prevStats) => {
      const newStats = { ...prevStats };
      newStats.gamesPlayed += 1;
      if (hasWon) {
        newStats.wins += 1;
        newStats.currentStreak += 1;
        if (newStats.currentStreak > newStats.maxStreak) {
          newStats.maxStreak = newStats.currentStreak;
        }
        newStats.guessDistribution[guessCount] = (newStats.guessDistribution[guessCount] || 0) + 1;
      } else {
        newStats.currentStreak = 0;
      }
      try {
        localStorage.setItem(STATS_KEY, JSON.stringify(newStats));
      } catch (error) {
        console.error('Error saving stats to localStorage', error);
      }
      return newStats;
    });
  }, []);

  return { stats, updateStats };
}
