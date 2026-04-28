import { useState, useCallback, useRef, useEffect } from 'react';
import { GameMode, GameModeConfig, GAME_MODES } from '@/types/gameTypes';

export type GameState = 'MENU' | 'WAITING' | 'RUNNING' | 'FEEDBACK' | 'GAME_OVER';

interface GameResult {
  measuredTime: number;
  errorMs: number;
  isSuccess: boolean;
}

interface GameEngineState {
  gameState: GameState;
  score: number;
  currentMargin: number;
  rotation: number;
  lastResult: GameResult | null;
  feedbackType: 'success' | 'fail' | null;
  currentMode: GameMode;
  currentTarget: number;
  handVisible: boolean;
}

const INITIAL_MARGIN = 100;
const MARGIN_REDUCTION = 10;
const POINTS_PER_REDUCTION = 3;
const MIN_MARGIN = 20;
const MIN_DELAY = 500;
const MAX_DELAY = 2500;

export const useGameEngine = () => {
  const [state, setState] = useState<GameEngineState>({
    gameState: 'MENU',
    score: 0,
    currentMargin: INITIAL_MARGIN,
    rotation: 0,
    lastResult: null,
    feedbackType: null,
    currentMode: 'classic',
    currentTarget: 1000,
    handVisible: true,
  });

  const startTimeRef = useRef<number>(0);
  const animationFrameRef = useRef<number>(0);
  const delayTimeoutRef = useRef<number>(0);
  const feedbackTimeoutRef = useRef<number>(0);
  const modeConfigRef = useRef<GameModeConfig>(GAME_MODES.classic);
  const chaosPhaseRef = useRef<number>(0);
  const currentTargetRef = useRef<number>(1000);

  const calculateMargin = useCallback((score: number) => {
    const reductions = Math.floor(score / POINTS_PER_REDUCTION);
    return Math.max(MIN_MARGIN, INITIAL_MARGIN - reductions * MARGIN_REDUCTION);
  }, []);

  const getRandomTarget = useCallback((config: GameModeConfig): number => {
    if (config.variableTargets && config.variableTargets.length > 0) {
      const randomIndex = Math.floor(Math.random() * config.variableTargets.length);
      return config.variableTargets[randomIndex];
    }
    return config.targetTime;
  }, []);

  const startAnimation = useCallback(() => {
    startTimeRef.current = performance.now();
    chaosPhaseRef.current = Math.random() * Math.PI * 2; // Random starting phase for chaos
    
    const animate = () => {
      const elapsed = performance.now() - startTimeRef.current;
      const config = modeConfigRef.current;
      const target = currentTargetRef.current;
      
      // Base rotation: one full rotation = target time
      let rotation = (elapsed / target) * 360;
      
      // Apply chaos effect if enabled
      if (config.chaosFactor > 0) {
        // Subtle sinusoidal variation that changes over time
        const chaosFrequency = 2 + Math.sin(chaosPhaseRef.current) * 1.5;
        const chaosAmount = Math.sin(elapsed * 0.003 * chaosFrequency + chaosPhaseRef.current);
        const maxOffset = config.chaosFactor * 30; // max degrees offset
        rotation += chaosAmount * maxOffset;
      }
      
      setState(prev => ({ ...prev, rotation }));
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    
    animationFrameRef.current = requestAnimationFrame(animate);
  }, []);

  const stopAnimation = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
  }, []);

  const setMode = useCallback((mode: GameMode) => {
    const config = GAME_MODES[mode];
    modeConfigRef.current = config;
    setState(prev => ({
      ...prev,
      currentMode: mode,
      handVisible: config.handVisible,
    }));
  }, []);

  const startGame = useCallback((mode?: GameMode) => {
    const selectedMode = mode || state.currentMode;
    const config = GAME_MODES[selectedMode];
    modeConfigRef.current = config;
    
    const target = getRandomTarget(config);
    currentTargetRef.current = target;

    setState({
      gameState: 'WAITING',
      score: 0,
      currentMargin: INITIAL_MARGIN,
      rotation: 0,
      lastResult: null,
      feedbackType: null,
      currentMode: selectedMode,
      currentTarget: target,
      handVisible: config.handVisible,
    });

    const delay = MIN_DELAY + Math.random() * (MAX_DELAY - MIN_DELAY);
    
    delayTimeoutRef.current = window.setTimeout(() => {
      setState(prev => ({ ...prev, gameState: 'RUNNING' }));
      startAnimation();
    }, delay);
  }, [state.currentMode, startAnimation, getRandomTarget]);

  const startNextRound = useCallback((currentScore: number) => {
    const newMargin = calculateMargin(currentScore);
    const config = modeConfigRef.current;
    
    const target = getRandomTarget(config);
    currentTargetRef.current = target;
    
    setState(prev => ({
      ...prev,
      gameState: 'WAITING',
      rotation: 0,
      currentMargin: newMargin,
      feedbackType: null,
      currentTarget: target,
      handVisible: true, // Show hand briefly before hiding again
    }));

    // For blind mode, hide hand again after a brief moment
    if (!config.handVisible) {
      setTimeout(() => {
        setState(prev => ({ ...prev, handVisible: false }));
      }, 100);
    }

    const delay = MIN_DELAY + Math.random() * (MAX_DELAY - MIN_DELAY);
    
    delayTimeoutRef.current = window.setTimeout(() => {
      setState(prev => ({ 
        ...prev, 
        gameState: 'RUNNING',
        handVisible: config.handVisible,
      }));
      startAnimation();
    }, delay);
  }, [startAnimation, calculateMargin, getRandomTarget]);

  const handleTap = useCallback(() => {
    if (state.gameState === 'WAITING') {
      stopAnimation();
      clearTimeout(delayTimeoutRef.current);
      
      const result: GameResult = {
        measuredTime: 0,
        errorMs: currentTargetRef.current,
        isSuccess: false,
      };

      setState(prev => ({
        ...prev,
        gameState: 'FEEDBACK',
        lastResult: result,
        feedbackType: 'fail',
        handVisible: true, // Always show hand on feedback
      }));

      feedbackTimeoutRef.current = window.setTimeout(() => {
        setState(prev => ({ ...prev, gameState: 'GAME_OVER' }));
      }, 300);
      
      return;
    }

    if (state.gameState !== 'RUNNING') return;

    stopAnimation();
    
    const measuredTime = performance.now() - startTimeRef.current;
    const target = currentTargetRef.current;
    const errorMs = Math.abs(measuredTime - target);
    const isSuccess = errorMs <= state.currentMargin;

    const result: GameResult = {
      measuredTime,
      errorMs,
      isSuccess,
    };

    const newScore = isSuccess ? state.score + 1 : state.score;

    setState(prev => ({
      ...prev,
      gameState: 'FEEDBACK',
      score: newScore,
      lastResult: result,
      feedbackType: isSuccess ? 'success' : 'fail',
      handVisible: true, // Always show hand on feedback
    }));

    feedbackTimeoutRef.current = window.setTimeout(() => {
      if (isSuccess) {
        startNextRound(newScore);
      } else {
        setState(prev => ({ ...prev, gameState: 'GAME_OVER' }));
      }
    }, 300);
  }, [state.gameState, state.score, state.currentMargin, stopAnimation, startNextRound]);

  const goToMenu = useCallback(() => {
    stopAnimation();
    clearTimeout(delayTimeoutRef.current);
    clearTimeout(feedbackTimeoutRef.current);
    
    setState({
      gameState: 'MENU',
      score: 0,
      currentMargin: INITIAL_MARGIN,
      rotation: 0,
      lastResult: null,
      feedbackType: null,
      currentMode: state.currentMode,
      currentTarget: 1000,
      handVisible: true,
    });
  }, [stopAnimation, state.currentMode]);

  useEffect(() => {
    return () => {
      stopAnimation();
      clearTimeout(delayTimeoutRef.current);
      clearTimeout(feedbackTimeoutRef.current);
    };
  }, [stopAnimation]);

  return {
    ...state,
    startGame,
    handleTap,
    goToMenu,
    setMode,
  };
};
