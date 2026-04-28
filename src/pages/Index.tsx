import { useState, useCallback } from 'react';
import { useGameEngine } from '@/hooks/useGameEngine';
import { useHighScore } from '@/hooks/useHighScore';
import { Menu } from '@/components/game/Menu';
import { GameArea } from '@/components/game/GameArea';
import { GameOver } from '@/components/game/GameOver';

const Index = () => {
  const {
    gameState,
    score,
    currentMargin,
    rotation,
    lastResult,
    feedbackType,
    currentMode,
    handVisible,
    startGame,
    handleTap,
    goToMenu,
    setMode,
  } = useGameEngine();

  const { highScore, updateHighScore } = useHighScore();
  const [isNewRecord, setIsNewRecord] = useState(false);

  // Check for new record when entering GAME_OVER
  if (gameState === 'GAME_OVER' && lastResult && !isNewRecord && score > 0) {
    const newRecord = updateHighScore(score);
    if (newRecord) {
      setIsNewRecord(true);
    }
  }

  const handleRetry = useCallback(() => {
    setIsNewRecord(false);
    startGame();
  }, [startGame]);

  const handleMenu = useCallback(() => {
    setIsNewRecord(false);
    goToMenu();
  }, [goToMenu]);

  // Pantalla de menú
  if (gameState === 'MENU') {
    return (
      <Menu 
        onStart={handleRetry} 
        highScore={highScore} 
        currentMode={currentMode}
        onModeChange={setMode}
      />
    );
  }

  // Pantalla de game over
  if (gameState === 'GAME_OVER' && lastResult) {
    return (
      <GameOver
        measuredTime={lastResult.measuredTime}
        errorMs={lastResult.errorMs}
        score={score}
        highScore={Math.max(highScore, score)}
        isNewRecord={isNewRecord}
        onRetry={handleRetry}
        onMenu={handleMenu}
      />
    );
  }

  // Área de juego (WAITING, RUNNING, FEEDBACK)
  return (
    <GameArea
      gameState={gameState}
      rotation={rotation}
      score={score}
      currentMargin={currentMargin}
      feedbackType={feedbackType}
      handVisible={handVisible}
      onTap={handleTap}
    />
  );
};

export default Index;
