import React from 'react';
import useGameStore from '../store/gameStore';

const LevelUpScreen = () => {
  const availableUpgrades = useGameStore(state => state.availableUpgrades);
  const selectUpgrade = useGameStore(state => state.selectUpgrade);
  const player = useGameStore(state => state.player);

  return (
    <div style={styles.overlay}>
      <div style={styles.container}>
        <h1 style={styles.title}>LEVEL UP!</h1>
        <h2 style={styles.level}>Nível {player.level}</h2>

        <div style={styles.upgradesContainer}>
          {availableUpgrades.map(upgrade => (
            <div
              key={upgrade.id}
              style={styles.upgradeCard}
              onClick={() => selectUpgrade(upgrade.id)}
            >
              <div style={styles.upgradeHeader}>
                <h3 style={styles.upgradeName}>{upgrade.name}</h3>
                <div style={styles.upgradeType}>
                  {upgrade.type === 'stat' ? '📊 STAT' : '✨ ABILITY'}
                </div>
              </div>

              <p style={styles.upgradeDescription}>{upgrade.description}</p>

              {upgrade.type === 'ability' && (
                <div style={styles.abilityDetails}>
                  <div style={styles.abilityName}>{upgrade.ability.name}</div>
                  <div style={styles.abilityInfo}>
                    <div>Dano: {upgrade.ability.damage || 'N/A'}</div>
                    <div>Cooldown: {(upgrade.ability.cooldown / 1000).toFixed(1)}s</div>
                  </div>
                </div>
              )}

              <button style={styles.selectButton}>SELECIONAR</button>
            </div>
          ))}
        </div>

        <div style={styles.hint}>Clique em um upgrade para continuar</div>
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
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2000
  },
  container: {
    maxWidth: '1200px',
    padding: '40px',
    textAlign: 'center',
    color: '#fff'
  },
  title: {
    fontSize: '4rem',
    marginBottom: '10px',
    background: 'linear-gradient(45deg, #f06, #48f)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    textShadow: '0 0 30px rgba(72, 136, 255, 0.5)'
  },
  level: {
    fontSize: '2rem',
    marginBottom: '40px',
    color: '#ffd700'
  },
  upgradesContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
    marginBottom: '30px'
  },
  upgradeCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    border: '2px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '15px',
    padding: '30px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    ':hover': {
      transform: 'scale(1.05)',
      borderColor: '#48f',
      boxShadow: '0 0 30px rgba(72, 136, 255, 0.5)'
    }
  },
  upgradeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px'
  },
  upgradeName: {
    fontSize: '1.3rem',
    margin: 0,
    color: '#fff'
  },
  upgradeType: {
    fontSize: '0.8rem',
    padding: '5px 10px',
    backgroundColor: 'rgba(72, 136, 255, 0.3)',
    borderRadius: '5px',
    fontWeight: 'bold'
  },
  upgradeDescription: {
    fontSize: '1rem',
    opacity: 0.9,
    marginBottom: '20px',
    minHeight: '60px'
  },
  abilityDetails: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: '15px',
    borderRadius: '10px',
    marginBottom: '15px'
  },
  abilityName: {
    fontSize: '0.9rem',
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#48f'
  },
  abilityInfo: {
    fontSize: '0.85rem',
    display: 'flex',
    justifyContent: 'space-around',
    opacity: 0.8
  },
  selectButton: {
    width: '100%',
    padding: '15px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    backgroundColor: '#48f',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  hint: {
    fontSize: '0.9rem',
    opacity: 0.6,
    marginTop: '20px'
  }
};

export default LevelUpScreen;
