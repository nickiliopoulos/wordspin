import type { LetterStatus } from './types';
import { WORD_LENGTH } from './constants';

export function computeGuess(guess: string, solution: string): LetterStatus[] {
  const result: LetterStatus[] = Array(WORD_LENGTH).fill('absent');
  const solutionLetters = solution.split('');
  const guessLetters = guess.split('');
  const usedSolutionIndices = new Set<number>();

  // First pass: find correct letters (green)
  guessLetters.forEach((letter, index) => {
    if (solutionLetters[index] === letter) {
      result[index] = 'correct';
      usedSolutionIndices.add(index);
    }
  });

  // Second pass: find present letters (yellow)
  guessLetters.forEach((letter, index) => {
    if (result[index] === 'correct') {
      return;
    }

    const foundIndex = solutionLetters.findIndex(
      (solLetter, solIndex) =>
        !usedSolutionIndices.has(solIndex) && solLetter === letter
    );

    if (foundIndex !== -1) {
      result[index] = 'present';
      usedSolutionIndices.add(foundIndex);
    }
  });

  return result;
}
