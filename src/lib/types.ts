export type LetterStatus = 'correct' | 'present' | 'absent' | 'empty' | 'typing';

export type GameStats = {
  gamesPlayed: number;
  wins: number;
  currentStreak: number;
  maxStreak: number;
  guessDistribution: Record<number, number>;
};
