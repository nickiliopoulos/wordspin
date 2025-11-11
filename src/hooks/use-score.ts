'use client';

import { useState, useEffect, useCallback } from 'react';

const SCORE_KEY = 'word_spin_score_v1';

export function useScore() {
  const [score, setScore] = useState(0);

  useEffect(() => {
    try {
      const storedScore = localStorage.getItem(SCORE_KEY);
      if (storedScore) {
        setScore(JSON.parse(storedScore));
      }
    } catch (error) {
      console.error('Error reading score from localStorage', error);
      setScore(0);
    }
  }, []);

  const updateScore = useCallback((points: number) => {
    setScore((prevScore) => {
      const newScore = prevScore + points;
      try {
        localStorage.setItem(SCORE_KEY, JSON.stringify(newScore));
      } catch (error) {
        console.error('Error saving score to localStorage', error);
      }
      return newScore;
    });
  }, []);

  return { score, updateScore };
}
