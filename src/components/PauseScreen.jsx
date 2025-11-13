import React from 'react';
import useGameStore from '../store/gameStore';

const PauseScreen = () => {
  const resumeGame = useGameStore(state => state.resumeGame);
  const resetGame = useGameStore(state => state.resetGame);

  return (
    <div style={styles.overlay}>
      <div style={styles.container}>
        <h1 style={styles.title}>PAUSADO</h1>

        <div style={styles.buttons}>
          <button style={styles.button} onClick={resumeGame}>
            CONTINUAR
          </button>
          <button style={{ ...styles.button, ...styles.secondaryButton }} onClick={resetGame}>
            VOLTAR AO MENU
          </button>
        </div>

        <div style={styles.controls}>
          <h3 style={styles.controlsTitle}>Controles</h3>
          <div style={styles.controlsList}>
            <div><strong>WASD</strong> - Mover</div>
            <div><strong>ESC</strong> - Pausar/Retomar</div>
          </div>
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
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2000
  },
  container: {
    maxWidth: '400px',
    padding: '40px',
    textAlign: 'center',
    color: '#fff',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '20px',
    border: '2px solid rgba(255, 255, 255, 0.2)'
  },
  title: {
    fontSize: '3rem',
    marginBottom: '40px',
    color: '#ffd700',
    textShadow: '0 0 20px rgba(255, 215, 0, 0.5)'
  },
  buttons: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    marginBottom: '30px'
  },
  button: {
    padding: '15px',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    backgroundColor: '#48f',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  secondaryButton: {
    backgroundColor: '#666'
  },
  controls: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: '20px',
    borderRadius: '10px'
  },
  controlsTitle: {
    fontSize: '1.2rem',
    marginBottom: '10px'
  },
  controlsList: {
    fontSize: '0.9rem',
    opacity: 0.8
  }
};

export default PauseScreen;
