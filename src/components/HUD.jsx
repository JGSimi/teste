import React from 'react';
import useGameStore from '../store/gameStore';
import { characters } from '../data/characters';

const HUD = () => {
  const player = useGameStore(state => state.player);
  const selectedCharacter = useGameStore(state => state.selectedCharacter);
  const gameTime = useGameStore(state => state.gameTime);

  const character = characters[selectedCharacter];

  const healthPercentage = (player.health / player.maxHealth) * 100;
  const xpPercentage = (player.xp / player.xpToNextLevel) * 100;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div style={styles.container}>
      {/* Topo - Informações principais */}
      <div style={styles.topBar}>
        <div style={styles.characterInfo}>
          <div style={styles.characterIcon} style={{ backgroundColor: character.color }}>
            {character.shape[0].toUpperCase()}
          </div>
          <div>
            <div style={styles.characterName}>{character.name}</div>
            <div style={styles.level}>Nível {player.level}</div>
          </div>
        </div>

        <div style={styles.timer}>
          <div style={styles.timerLabel}>TEMPO</div>
          <div style={styles.timerValue}>{formatTime(gameTime)}</div>
        </div>
      </div>

      {/* Barras de vida e XP */}
      <div style={styles.bars}>
        {/* Barra de Vida */}
        <div style={styles.barContainer}>
          <div style={styles.barLabel}>
            <span>❤️ VIDA</span>
            <span>{Math.ceil(player.health)} / {player.maxHealth}</span>
          </div>
          <div style={styles.barBackground}>
            <div
              style={{
                ...styles.barFill,
                ...styles.healthBar,
                width: `${healthPercentage}%`
              }}
            />
          </div>
        </div>

        {/* Barra de XP */}
        <div style={styles.barContainer}>
          <div style={styles.barLabel}>
            <span>⭐ EXPERIÊNCIA</span>
            <span>{player.xp} / {player.xpToNextLevel}</span>
          </div>
          <div style={styles.barBackground}>
            <div
              style={{
                ...styles.barFill,
                ...styles.xpBar,
                width: `${xpPercentage}%`
              }}
            />
          </div>
        </div>
      </div>

      {/* Estatísticas */}
      <div style={styles.stats}>
        <div style={styles.stat}>
          <div style={styles.statIcon}>⚔️</div>
          <div style={styles.statValue}>{Math.round(player.stats.damage * 100)}%</div>
        </div>
        <div style={styles.stat}>
          <div style={styles.statIcon}>⚡</div>
          <div style={styles.statValue}>
            {Math.round((player.stats.speed + player.stats.speedBonus) * 100) / 100}
          </div>
        </div>
        <div style={styles.stat}>
          <div style={styles.statIcon}>🛡️</div>
          <div style={styles.statValue}>{Math.round(player.stats.damageReduction * 100)}%</div>
        </div>
      </div>

      {/* Habilidades ativas */}
      <div style={styles.abilities}>
        {player.abilities.map((ability, index) => (
          <div key={index} style={styles.abilityIcon} title={ability.name}>
            {ability.name[0]}
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    padding: '20px',
    pointerEvents: 'none',
    color: '#fff',
    fontFamily: 'Arial, sans-serif',
    zIndex: 1000
  },
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  characterInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: '10px 15px',
    borderRadius: '10px'
  },
  characterIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '5px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.5rem',
    fontWeight: 'bold'
  },
  characterName: {
    fontSize: '1rem',
    fontWeight: 'bold'
  },
  level: {
    fontSize: '0.8rem',
    opacity: 0.8
  },
  timer: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: '10px 20px',
    borderRadius: '10px',
    textAlign: 'center'
  },
  timerLabel: {
    fontSize: '0.7rem',
    opacity: 0.8,
    marginBottom: '5px'
  },
  timerValue: {
    fontSize: '1.5rem',
    fontWeight: 'bold'
  },
  bars: {
    maxWidth: '600px',
    margin: '0 auto'
  },
  barContainer: {
    marginBottom: '15px'
  },
  barLabel: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.85rem',
    marginBottom: '5px',
    textShadow: '0 2px 4px rgba(0, 0, 0, 0.8)'
  },
  barBackground: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    height: '25px',
    borderRadius: '12px',
    overflow: 'hidden',
    border: '2px solid rgba(255, 255, 255, 0.2)'
  },
  barFill: {
    height: '100%',
    transition: 'width 0.3s ease',
    boxShadow: '0 0 10px rgba(255, 255, 255, 0.5)'
  },
  healthBar: {
    background: 'linear-gradient(90deg, #ff4444, #ff6666)'
  },
  xpBar: {
    background: 'linear-gradient(90deg, #4444ff, #6666ff)'
  },
  stats: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
    marginTop: '20px'
  },
  stat: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: '10px 15px',
    borderRadius: '10px',
    textAlign: 'center',
    minWidth: '60px'
  },
  statIcon: {
    fontSize: '1.5rem',
    marginBottom: '5px'
  },
  statValue: {
    fontSize: '0.9rem',
    fontWeight: 'bold'
  },
  abilities: {
    position: 'absolute',
    bottom: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: '10px'
  },
  abilityIcon: {
    width: '50px',
    height: '50px',
    backgroundColor: 'rgba(72, 136, 255, 0.8)',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.5)'
  }
};

export default HUD;
