export const characters = {
  cube: {
    id: 'cube',
    name: 'Cubo',
    shape: 'box',
    color: '#ff4444',
    baseStats: {
      health: 100,
      speed: 5,
      damage: 10
    },
    passive: {
      name: 'Resistência Sólida',
      description: 'Recebe 15% menos dano de todos os ataques',
      effect: 'damageReduction',
      value: 0.15
    },
    startAbility: {
      name: 'Projétil Cubic',
      description: 'Dispara cubos que ricocheteiam',
      type: 'projectile',
      damage: 15,
      speed: 8,
      cooldown: 1000,
      projectileCount: 1,
      piercing: false,
      bounces: 2
    }
  },
  sphere: {
    id: 'sphere',
    name: 'Esfera',
    shape: 'sphere',
    color: '#4444ff',
    baseStats: {
      health: 80,
      speed: 7,
      damage: 8
    },
    passive: {
      name: 'Mobilidade Fluida',
      description: 'Velocidade aumentada em 25%',
      effect: 'speedBonus',
      value: 0.25
    },
    startAbility: {
      name: 'Órbitas Giratórias',
      description: 'Esferas orbitam ao redor causando dano',
      type: 'orbital',
      damage: 12,
      speed: 3,
      cooldown: 100,
      orbitalCount: 3,
      radius: 2
    }
  },
  pyramid: {
    id: 'pyramid',
    name: 'Pirâmide',
    shape: 'cone',
    color: '#44ff44',
    baseStats: {
      health: 90,
      speed: 5.5,
      damage: 12
    },
    passive: {
      name: 'Precisão Apical',
      description: 'Dano crítico aumentado (20% chance de 2x dano)',
      effect: 'criticalChance',
      value: 0.20
    },
    startAbility: {
      name: 'Laser Perfurante',
      description: 'Dispara laser que atravessa inimigos',
      type: 'projectile',
      damage: 20,
      speed: 12,
      cooldown: 1500,
      projectileCount: 1,
      piercing: true,
      bounces: 0
    }
  },
  torus: {
    id: 'torus',
    name: 'Toroide',
    shape: 'torus',
    color: '#ffff44',
    baseStats: {
      health: 110,
      speed: 4.5,
      damage: 9
    },
    passive: {
      name: 'Regeneração Circular',
      description: 'Regenera 2 HP por segundo',
      effect: 'healthRegen',
      value: 2
    },
    startAbility: {
      name: 'Anel Explosivo',
      description: 'Cria uma onda expansiva circular',
      type: 'aura',
      damage: 18,
      speed: 0,
      cooldown: 2000,
      radius: 5,
      duration: 500
    }
  }
};

export const difficulties = {
  easy: {
    id: 'easy',
    name: 'Fácil',
    enemyHealthMultiplier: 0.7,
    enemyDamageMultiplier: 0.7,
    enemySpeedMultiplier: 0.8,
    spawnRateMultiplier: 0.8,
    xpMultiplier: 1.2
  },
  normal: {
    id: 'normal',
    name: 'Normal',
    enemyHealthMultiplier: 1.0,
    enemyDamageMultiplier: 1.0,
    enemySpeedMultiplier: 1.0,
    spawnRateMultiplier: 1.0,
    xpMultiplier: 1.0
  },
  hard: {
    id: 'hard',
    name: 'Difícil',
    enemyHealthMultiplier: 1.5,
    enemyDamageMultiplier: 1.3,
    enemySpeedMultiplier: 1.2,
    spawnRateMultiplier: 1.3,
    xpMultiplier: 0.8
  },
  extreme: {
    id: 'extreme',
    name: 'Extremo',
    enemyHealthMultiplier: 2.0,
    enemyDamageMultiplier: 1.6,
    enemySpeedMultiplier: 1.4,
    spawnRateMultiplier: 1.6,
    xpMultiplier: 0.6
  }
};
