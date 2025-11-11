'use client';

import { useState, useEffect, useCallback } from 'react';

const COINS_KEY = 'word_spin_coins_v1';

export function useCoins() {
  const [coins, setCoins] = useState(0);

  useEffect(() => {
    try {
      const storedCoins = localStorage.getItem(COINS_KEY);
      if (storedCoins) {
        setCoins(JSON.parse(storedCoins));
      }
    } catch (error) {
      console.error('Error reading coins from localStorage', error);
      setCoins(0);
    }
  }, []);

  const updateCoins = useCallback((amount: number) => {
    setCoins((prevCoins) => {
      const newCoins = prevCoins + amount;
      try {
        localStorage.setItem(COINS_KEY, JSON.stringify(newCoins));
      } catch (error) {
        console.error('Error saving coins to localStorage', error);
      }
      return newCoins;
    });
  }, []);

  return { coins, updateCoins };
}
