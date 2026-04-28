import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'timing-game-highscore';

export const useHighScore = () => {
  const [highScore, setHighScore] = useState<number>(0);

  // Load high score from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = parseInt(stored, 10);
        if (!isNaN(parsed) && parsed >= 0) {
          setHighScore(parsed);
        }
      }
    } catch (e) {
      // localStorage not available
      console.warn('Could not load high score from localStorage');
    }
  }, []);

  const updateHighScore = useCallback((newScore: number): boolean => {
    if (newScore > highScore) {
      setHighScore(newScore);
      try {
        localStorage.setItem(STORAGE_KEY, newScore.toString());
      } catch (e) {
        console.warn('Could not save high score to localStorage');
      }
      return true; // New record!
    }
    return false;
  }, [highScore]);

  return {
    highScore,
    updateHighScore,
  };
};
