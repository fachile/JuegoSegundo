import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Trophy, Settings as SettingsIcon } from 'lucide-react';
import { ModeSelector } from './ModeSelector';
import { GameMode } from '@/types/gameTypes';

interface MenuProps {
  onStart: () => void;
  highScore?: number;
  currentMode: GameMode;
  onModeChange: (mode: GameMode) => void;
}

export const Menu = memo(({ onStart, highScore = 0, currentMode, onModeChange }: MenuProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-6">
      <div className="text-center space-y-10 max-w-sm w-full">
        {/* Logo / Título */}
        <div className="space-y-4">
          <div className="w-24 h-24 mx-auto rounded-full border-4 border-foreground flex items-center justify-center relative">
            <div className="w-1 h-10 bg-foreground rounded-full transform -translate-y-1" />
            {/* Decorative buttons on clock logo */}
            <div className="absolute -top-3 left-3 w-3 h-2 bg-foreground rounded-sm" />
            <div className="absolute -top-3 right-3 w-3 h-2 bg-foreground rounded-sm" />
          </div>
          
          <h1 className="text-5xl font-bold tracking-tighter text-foreground">
            TIMING
          </h1>
          
          <p className="text-muted-foreground text-lg">
            Un segundo. Exacto.
          </p>
        </div>

        {/* High Score */}
        {highScore > 0 && (
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className="text-lg">Récord: <span className="font-bold text-foreground">{highScore}</span></span>
          </div>
        )}

        {/* Mode Selector */}
        <ModeSelector currentMode={currentMode} onModeChange={onModeChange} />

        {/* Instrucciones */}
        <div className="space-y-3 text-muted-foreground text-sm">
          <p>La manecilla girará.</p>
          <p>Toca cuando cumpla <span className="text-foreground font-semibold">1 segundo</span>.</p>
          <p>Sé preciso.</p>
        </div>

        {/* Botón de inicio */}
        <Button 
          onClick={onStart} 
          size="lg" 
          className="w-full text-xl h-16 font-semibold"
        >
          Jugar
        </Button>

        {/* Ajustes */}
        <Button asChild variant="ghost" size="sm" className="w-full">
          <Link to="/settings" aria-label="Ajustes">
            <SettingsIcon className="w-4 h-4 mr-2" />
            Ajustes
          </Link>
        </Button>
      </div>
    </div>
  );
});

Menu.displayName = 'Menu';
