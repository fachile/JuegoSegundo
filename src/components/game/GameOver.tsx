import { memo } from 'react';
import { Button } from '@/components/ui/button';
import { Trophy } from 'lucide-react';

interface GameOverProps {
  measuredTime: number;
  errorMs: number;
  score: number;
  highScore: number;
  isNewRecord: boolean;
  onRetry: () => void;
  onMenu: () => void;
}

export const GameOver = memo(({ 
  measuredTime, 
  errorMs, 
  score, 
  highScore,
  isNewRecord,
  onRetry, 
  onMenu 
}: GameOverProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-6 animate-fade-in">
      <div className="text-center space-y-8 max-w-sm w-full">
        {/* Título */}
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          Game Over
        </h1>

        {/* Estadísticas */}
        <div className="space-y-4 py-6">
          <div className="stat-row">
            <span className="stat-label">Tiempo medido</span>
            <span className="stat-value">{measuredTime.toFixed(0)} ms</span>
          </div>
          
          <div className="stat-row">
            <span className="stat-label">Error</span>
            <span className="stat-value text-destructive">
              {errorMs > 0 ? `±${errorMs.toFixed(0)} ms` : '—'}
            </span>
          </div>
          
          <div className="stat-row border-t border-border pt-4">
            <span className="stat-label text-lg">Puntaje final</span>
            <span className="stat-value text-3xl font-bold">{score}</span>
          </div>
          
          {/* High Score */}
          <div className={`stat-row border-t border-border pt-4 ${isNewRecord ? 'animate-pulse' : ''}`}>
            <span className="stat-label flex items-center gap-2">
              <Trophy className={`w-4 h-4 ${isNewRecord ? 'text-yellow-500' : 'text-muted-foreground'}`} />
              Récord
            </span>
            <span className={`stat-value ${isNewRecord ? 'text-yellow-500 font-bold' : ''}`}>
              {highScore}
              {isNewRecord && (
                <span className="ml-2 text-sm font-normal text-yellow-500">
                  ¡Nuevo!
                </span>
              )}
            </span>
          </div>
        </div>

        {/* Botones */}
        <div className="flex flex-col gap-3 pt-4">
          <Button 
            onClick={onRetry} 
            size="lg" 
            className="w-full text-lg h-14"
          >
            Reintentar
          </Button>
          
          <Button 
            onClick={onMenu} 
            variant="outline" 
            size="lg"
            className="w-full text-lg h-14"
          >
            Menú
          </Button>
        </div>
      </div>
    </div>
  );
});

GameOver.displayName = 'GameOver';
