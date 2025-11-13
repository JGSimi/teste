import React, { useState } from 'react';
import { characters, difficulties } from '../data/characters';
import useGameStore from '../store/gameStore';

const MainMenu = () => {
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState('normal');
  const startGame = useGameStore(state => state.startGame);

  const handleStartGame = () => {
    if (selectedCharacter) {
      startGame(selectedCharacter, selectedDifficulty);
    }
  };

  const characterList = Object.values(characters);
  const difficultyList = Object.values(difficulties);

  return (
    <div style={styles.container}>
      <div style={styles.menu}>
        <h1 style={styles.title}>MEGABONK 3D</h1>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Escolha seu Personagem</h2>
          <div style={styles.characterGrid}>
            {characterList.map(char => (
              <div
                key={char.id}
                style={{
                  ...styles.characterCard,
                  ...(selectedCharacter === char.id ? styles.selectedCard : {})
                }}
                onClick={() => setSelectedCharacter(char.id)}
              >
                <div style={{ ...styles.characterPreview, backgroundColor: char.color }}>
                  <div style={styles.shapeLabel}>{char.shape.toUpperCase()}</div>
                </div>
                <h3 style={styles.characterName}>{char.name}</h3>
                <div style={styles.stats}>
                  <div style={styles.stat}>
                    <span style={styles.statLabel}>❤️</span>
                    <span>{char.baseStats.health}</span>
                  </div>
                  <div style={styles.stat}>
                    <span style={styles.statLabel}>⚡</span>
                    <span>{char.baseStats.speed}</span>
                  </div>
                  <div style={styles.stat}>
                    <span style={styles.statLabel}>⚔️</span>
                    <span>{char.baseStats.damage}</span>
                  </div>
                </div>
                <div style={styles.passive}>
                  <strong style={styles.passiveTitle}>Passiva:</strong>
                  <div style={styles.passiveName}>{char.passive.name}</div>
                  <div style={styles.passiveDesc}>{char.passive.description}</div>
                </div>
                <div style={styles.ability}>
                  <strong style={styles.abilityTitle}>Habilidade:</strong>
                  <div style={styles.abilityName}>{char.startAbility.name}</div>
                  <div style={styles.abilityDesc}>{char.startAbility.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Escolha a Dificuldade</h2>
          <div style={styles.difficultyGrid}>
            {difficultyList.map(diff => (
              <div
                key={diff.id}
                style={{
                  ...styles.difficultyCard,
                  ...(selectedDifficulty === diff.id ? styles.selectedDifficultyCard : {})
                }}
                onClick={() => setSelectedDifficulty(diff.id)}
              >
                <h3 style={styles.difficultyName}>{diff.name}</h3>
                <div style={styles.difficultyDetails}>
                  <div>Inimigos: {Math.round(diff.enemyHealthMultiplier * 100)}% HP</div>
                  <div>Dano: {Math.round(diff.enemyDamageMultiplier * 100)}%</div>
                  <div>XP: {Math.round(diff.xpMultiplier * 100)}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          style={{
            ...styles.startButton,
            ...(selectedCharacter ? {} : styles.disabledButton)
          }}
          onClick={handleStartGame}
          disabled={!selectedCharacter}
        >
          {selectedCharacter ? 'INICIAR JOGO' : 'SELECIONE UM PERSONAGEM'}
        </button>

        <div style={styles.controls}>
          <h3 style={styles.controlsTitle}>Controles</h3>
          <div style={styles.controlsList}>
            <div><strong>WASD</strong> - Mover</div>
            <div><strong>ESC</strong> - Pausar</div>
            <div>Habilidades são automáticas!</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: '100vw',
    height: '100vh',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    overflow: 'auto'
  },
  menu: {
    maxWidth: '1200px',
    width: '100%',
    color: '#fff'
  },
  title: {
    fontSize: '4rem',
    textAlign: 'center',
    marginBottom: '2rem',
    textShadow: '0 0 20px rgba(255, 255, 255, 0.5)',
    background: 'linear-gradient(45deg, #f06, #48f)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  section: {
    marginBottom: '2rem'
  },
  sectionTitle: {
    fontSize: '1.5rem',
    marginBottom: '1rem',
    textAlign: 'center'
  },
  characterGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1rem',
    marginBottom: '1rem'
  },
  characterCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    border: '2px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '10px',
    padding: '1rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textAlign: 'center'
  },
  selectedCard: {
    border: '2px solid #48f',
    backgroundColor: 'rgba(72, 136, 255, 0.1)',
    boxShadow: '0 0 20px rgba(72, 136, 255, 0.5)',
    transform: 'scale(1.05)'
  },
  characterPreview: {
    width: '80px',
    height: '80px',
    margin: '0 auto 1rem',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  shapeLabel: {
    fontSize: '0.7rem',
    fontWeight: 'bold',
    color: '#fff',
    textShadow: '0 2px 4px rgba(0,0,0,0.5)'
  },
  characterName: {
    fontSize: '1.3rem',
    marginBottom: '0.5rem'
  },
  stats: {
    display: 'flex',
    justifyContent: 'space-around',
    marginBottom: '1rem',
    padding: '0.5rem',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '5px'
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.2rem'
  },
  statLabel: {
    fontSize: '1.2rem'
  },
  passive: {
    marginBottom: '1rem',
    padding: '0.5rem',
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderRadius: '5px',
    textAlign: 'left'
  },
  passiveTitle: {
    color: '#ffd700',
    fontSize: '0.9rem'
  },
  passiveName: {
    fontSize: '0.9rem',
    marginTop: '0.3rem',
    fontWeight: 'bold'
  },
  passiveDesc: {
    fontSize: '0.8rem',
    marginTop: '0.2rem',
    opacity: 0.8
  },
  ability: {
    padding: '0.5rem',
    backgroundColor: 'rgba(72, 136, 255, 0.1)',
    borderRadius: '5px',
    textAlign: 'left'
  },
  abilityTitle: {
    color: '#48f',
    fontSize: '0.9rem'
  },
  abilityName: {
    fontSize: '0.9rem',
    marginTop: '0.3rem',
    fontWeight: 'bold'
  },
  abilityDesc: {
    fontSize: '0.8rem',
    marginTop: '0.2rem',
    opacity: 0.8
  },
  difficultyGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '1rem'
  },
  difficultyCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    border: '2px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '10px',
    padding: '1rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textAlign: 'center'
  },
  selectedDifficultyCard: {
    border: '2px solid #f06',
    backgroundColor: 'rgba(255, 0, 102, 0.1)',
    boxShadow: '0 0 20px rgba(255, 0, 102, 0.3)'
  },
  difficultyName: {
    fontSize: '1.2rem',
    marginBottom: '0.5rem'
  },
  difficultyDetails: {
    fontSize: '0.8rem',
    opacity: 0.8
  },
  startButton: {
    width: '100%',
    padding: '1.5rem',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    backgroundColor: '#48f',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    marginTop: '2rem',
    transition: 'all 0.3s ease',
    textShadow: '0 2px 4px rgba(0,0,0,0.3)'
  },
  disabledButton: {
    backgroundColor: '#555',
    cursor: 'not-allowed',
    opacity: 0.5
  },
  controls: {
    marginTop: '2rem',
    textAlign: 'center',
    padding: '1rem',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '10px'
  },
  controlsTitle: {
    fontSize: '1.2rem',
    marginBottom: '0.5rem'
  },
  controlsList: {
    fontSize: '0.9rem',
    opacity: 0.8
  }
};

export default MainMenu;
