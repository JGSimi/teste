import React from 'react';
import useGameStore from './store/gameStore';
import MainMenu from './components/MainMenu';
import Game from './components/Game';
import LevelUpScreen from './components/LevelUpScreen';
import GameOverScreen from './components/GameOverScreen';
import PauseScreen from './components/PauseScreen';

const App = () => {
  const gameState = useGameStore(state => state.gameState);

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {gameState === 'menu' && <MainMenu />}

      {(gameState === 'playing' || gameState === 'paused' || gameState === 'levelup' || gameState === 'gameover') && (
        <>
          <Game />

          {gameState === 'levelup' && <LevelUpScreen />}
          {gameState === 'paused' && <PauseScreen />}
          {gameState === 'gameover' && <GameOverScreen />}
        </>
      )}
    </div>
  );
};

export default App;
