import { memo } from 'react';
import { GameMode, GAME_MODES } from '@/types/gameTypes';
import { cn } from '@/lib/utils';

interface ModeSelectorProps {
  currentMode: GameMode;
  onModeChange: (mode: GameMode) => void;
}

const MODE_ICONS: Record<GameMode, string> = {
  classic: '⏱',
  variable: '🎲',
  chaos: '🌀',
  blind: '👁',
};

export const ModeSelector = memo(({ currentMode, onModeChange }: ModeSelectorProps) => {
  const modes = Object.values(GAME_MODES);

  return (
    <div className="flex gap-2 justify-center flex-wrap">
      {modes.map((mode) => (
        <button
          key={mode.id}
          onClick={() => onModeChange(mode.id)}
          className={cn(
            "px-4 py-2 rounded-full border-2 transition-all duration-200 text-sm font-medium",
            currentMode === mode.id
              ? "border-foreground bg-foreground text-background"
              : "border-muted-foreground/30 text-muted-foreground hover:border-foreground hover:text-foreground"
          )}
        >
          <span className="mr-1.5">{MODE_ICONS[mode.id]}</span>
          {mode.name}
        </button>
      ))}
    </div>
  );
});

ModeSelector.displayName = 'ModeSelector';
