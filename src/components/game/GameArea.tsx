import { memo, useState, useEffect } from 'react';
import { Clock } from './Clock';
import { FeedbackOverlay } from './FeedbackOverlay';
import { GameState } from '@/hooks/useGameEngine';

interface GameAreaProps {
  gameState: GameState;
  rotation: number;
  score: number;
  currentMargin: number;
  feedbackType: 'success' | 'fail' | null;
  handVisible: boolean;
  onTap: () => void;
}

export const GameArea = memo(({ 
  gameState, 
  rotation, 
  score, 
  currentMargin,
  feedbackType,
  handVisible,
  onTap 
}: GameAreaProps) => {
  const [justStopped, setJustStopped] = useState(false);
  const isPlaying = gameState === 'WAITING' || gameState === 'RUNNING' || gameState === 'FEEDBACK';
  const isRunning = gameState === 'RUNNING';

  // Reset justStopped after animation
  useEffect(() => {
    if (gameState === 'FEEDBACK') {
      setJustStopped(true);
      const timer = setTimeout(() => setJustStopped(false), 200);
      return () => clearTimeout(timer);
    }
  }, [gameState]);

  return (
    <div 
      className="flex flex-col items-center justify-center min-h-screen bg-background select-none cursor-pointer"
      onClick={onTap}
      onTouchStart={(e) => {
        e.preventDefault();
        onTap();
      }}
    >
      <FeedbackOverlay type={feedbackType} />
      
      {/* Score - solo visible durante el juego */}
      {isPlaying && score > 0 && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2">
          <span className="text-4xl font-bold text-foreground tabular-nums">
            {score}
          </span>
        </div>
      )}

      {/* Margen actual - indicador sutil */}
      {isPlaying && (
        <div className="absolute top-8 right-8">
          <span className="text-sm text-muted-foreground tabular-nums">
            ±{currentMargin}ms
          </span>
        </div>
      )}

      {/* Reloj */}
      <Clock 
        rotation={rotation} 
        size={280} 
        isRunning={isRunning}
        justStopped={justStopped}
        handVisible={handVisible}
      />

      {/* Estado waiting - indicador sutil */}
      {gameState === 'WAITING' && (
        <div className="absolute bottom-12">
          <span className="text-muted-foreground text-sm animate-pulse">
            Espera...
          </span>
        </div>
      )}
    </div>
  );
});

GameArea.displayName = 'GameArea';
