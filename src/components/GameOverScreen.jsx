import React from 'react';
import useGameStore from '../store/gameStore';
import { characters } from '../data/characters';

const GameOverScreen = () => {
  const resetGame = useGameStore(state => state.resetGame);
  const player = useGameStore(state => state.player);
  const selectedCharacter = useGameStore(state => state.selectedCharacter);
  const gameTime = useGameStore(state => state.gameTime);

  const character = characters[selectedCharacter];

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.container}>
        <h1 style={styles.title}>GAME OVER</h1>

        <div style={styles.statsContainer}>
          <div style={styles.characterSection}>
            <div style={{ ...styles.characterIcon, backgroundColor: character.color }}>
              {character.shape[0].toUpperCase()}
            </div>
            <div style={styles.characterName}>{character.name}</div>
          </div>

          <div style={styles.stats}>
            <div style={styles.statRow}>
              <span style={styles.statLabel}>Tempo Sobrevivido:</span>
              <span style={styles.statValue}>{formatTime(gameTime)}</span>
            </div>
            <div style={styles.statRow}>
              <span style={styles.statLabel}>Nível Alcançado:</span>
              <span style={styles.statValue}>{player.level}</span>
            </div>
            <div style={styles.statRow}>
              <span style={styles.statLabel}>Habilidades Desbloqueadas:</span>
              <span style={styles.statValue}>{player.abilities.length}</span>
            </div>
          </div>
        </div>

        <button style={styles.button} onClick={resetGame}>
          VOLTAR AO MENU
        </button>

        <div style={styles.tip}>
          Dica: Experimente diferentes personagens e dificuldades!
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2000
  },
  container: {
    maxWidth: '600px',
    padding: '40px',
    textAlign: 'center',
    color: '#fff',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '20px',
    border: '2px solid rgba(255, 255, 255, 0.1)'
  },
  title: {
    fontSize: '4rem',
    marginBottom: '40px',
    color: '#ff4444',
    textShadow: '0 0 30px rgba(255, 68, 68, 0.8)'
  },
  statsContainer: {
    marginBottom: '40px'
  },
  characterSection: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '20px',
    marginBottom: '30px'
  },
  characterIcon: {
    width: '60px',
    height: '60px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
    fontWeight: 'bold'
  },
  characterName: {
    fontSize: '2rem',
    fontWeight: 'bold'
  },
  stats: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: '30px',
    borderRadius: '15px'
  },
  statRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '15px 0',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    fontSize: '1.2rem'
  },
  statLabel: {
    opacity: 0.8
  },
  statValue: {
    fontWeight: 'bold',
    color: '#ffd700'
  },
  button: {
    width: '100%',
    padding: '20px',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    backgroundColor: '#48f',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginBottom: '20px'
  },
  tip: {
    fontSize: '0.9rem',
    opacity: 0.6,
    fontStyle: 'italic'
  }
};

export default GameOverScreen;
