import { create } from 'zustand';
import { characters, difficulties } from '../data/characters';
import { upgrades } from '../data/abilities';

const useGameStore = create((set, get) => ({
  // Estado do jogo
  gameState: 'menu', // 'menu', 'playing', 'paused', 'levelup', 'gameover'

  // Configuração
  selectedCharacter: null,
  selectedDifficulty: null,

  // Estatísticas do jogador
  player: {
    position: [0, 0.5, 0],
    health: 100,
    maxHealth: 100,
    level: 1,
    xp: 0,
    xpToNextLevel: 10,
    stats: {
      speed: 5,
      damage: 1.0,
      damageReduction: 0,
      speedBonus: 0,
      criticalChance: 0,
      healthRegen: 0,
      projectileSpeed: 1.0,
      cooldownReduction: 0,
      projectileCount: 0,
      areaSize: 1.0,
      pickupRadius: 2,
      lifesteal: 0,
      thorns: 0
    },
    abilities: [],
    activeEffects: []
  },

  // Entidades do jogo
  enemies: [],
  projectiles: [],
  xpOrbs: [],

  // Tempo de jogo
  gameTime: 0,

  // Upgrades disponíveis para escolha
  availableUpgrades: [],

  // Ações
  startGame: (characterId, difficultyId) => {
    const character = characters[characterId];
    const difficulty = difficulties[difficultyId];

    // Aplicar stats base do personagem
    const baseStats = {
      speed: character.baseStats.speed,
      damage: 1.0,
      damageReduction: 0,
      speedBonus: 0,
      criticalChance: 0,
      healthRegen: 0,
      projectileSpeed: 1.0,
      cooldownReduction: 0,
      projectileCount: 0,
      areaSize: 1.0,
      pickupRadius: 2,
      lifesteal: 0,
      thorns: 0
    };

    // Aplicar passiva do personagem
    if (character.passive.effect === 'damageReduction') {
      baseStats.damageReduction = character.passive.value;
    } else if (character.passive.effect === 'speedBonus') {
      baseStats.speedBonus = character.passive.value;
    } else if (character.passive.effect === 'criticalChance') {
      baseStats.criticalChance = character.passive.value;
    } else if (character.passive.effect === 'healthRegen') {
      baseStats.healthRegen = character.passive.value;
    }

    set({
      gameState: 'playing',
      selectedCharacter: characterId,
      selectedDifficulty: difficultyId,
      player: {
        position: [0, 0.5, 0],
        health: character.baseStats.health,
        maxHealth: character.baseStats.health,
        level: 1,
        xp: 0,
        xpToNextLevel: 10,
        stats: baseStats,
        abilities: [character.startAbility],
        activeEffects: []
      },
      enemies: [],
      projectiles: [],
      xpOrbs: [],
      gameTime: 0
    });
  },

  updatePlayerPosition: (position) => {
    set((state) => ({
      player: { ...state.player, position }
    }));
  },

  damagePlayer: (damage) => {
    const state = get();
    const character = characters[state.selectedCharacter];

    // Aplicar redução de dano
    const finalDamage = damage * (1 - state.player.stats.damageReduction);

    const newHealth = Math.max(0, state.player.health - finalDamage);

    set({
      player: { ...state.player, health: newHealth }
    });

    // Aplicar espinhos
    if (state.player.stats.thorns > 0) {
      const thornsDamage = damage * state.player.stats.thorns;
      // Encontrar inimigo mais próximo e aplicar dano
      // (isso seria feito no componente do jogo)
    }

    if (newHealth <= 0) {
      set({ gameState: 'gameover' });
    }
  },

  healPlayer: (amount) => {
    const state = get();
    const newHealth = Math.min(state.player.maxHealth, state.player.health + amount);
    set({
      player: { ...state.player, health: newHealth }
    });
  },

  addXP: (amount) => {
    const state = get();
    const difficulty = difficulties[state.selectedDifficulty];
    const xpGained = Math.floor(amount * difficulty.xpMultiplier);

    let newXP = state.player.xp + xpGained;
    let newLevel = state.player.level;
    let xpToNext = state.player.xpToNextLevel;

    // Level up
    while (newXP >= xpToNext) {
      newXP -= xpToNext;
      newLevel += 1;
      xpToNext = Math.floor(xpToNext * 1.2); // Aumenta XP necessário em 20%

      // Mostrar tela de level up
      set({ gameState: 'levelup' });
      get().generateUpgradeOptions();
    }

    set({
      player: {
        ...state.player,
        xp: newXP,
        level: newLevel,
        xpToNextLevel: xpToNext
      }
    });
  },

  generateUpgradeOptions: () => {
    // Selecionar 3 upgrades aleatórios
    const shuffled = [...upgrades].sort(() => Math.random() - 0.5);
    set({ availableUpgrades: shuffled.slice(0, 3) });
  },

  selectUpgrade: (upgradeId) => {
    const state = get();
    const upgrade = upgrades.find(u => u.id === upgradeId);

    if (!upgrade) return;

    if (upgrade.type === 'stat') {
      const newStats = { ...state.player.stats };

      if (upgrade.effect === 'maxHealth') {
        const newMaxHealth = state.player.maxHealth + upgrade.value;
        set({
          player: {
            ...state.player,
            maxHealth: newMaxHealth,
            health: state.player.health + upgrade.value
          }
        });
      } else if (upgrade.effect === 'speed' || upgrade.effect === 'damage' ||
                 upgrade.effect === 'projectileSpeed' || upgrade.effect === 'cooldownReduction' ||
                 upgrade.effect === 'areaSize' || upgrade.effect === 'pickupRadius' ||
                 upgrade.effect === 'speedBonus') {
        newStats[upgrade.effect] += upgrade.value;
      } else if (upgrade.effect === 'projectileCount') {
        newStats.projectileCount += upgrade.value;
      } else {
        newStats[upgrade.effect] = (newStats[upgrade.effect] || 0) + upgrade.value;
      }

      set({
        player: { ...state.player, stats: newStats }
      });
    } else if (upgrade.type === 'ability') {
      set({
        player: {
          ...state.player,
          abilities: [...state.player.abilities, upgrade.ability]
        }
      });
    }

    set({ gameState: 'playing' });
  },

  addEnemy: (enemy) => {
    set((state) => ({
      enemies: [...state.enemies, enemy]
    }));
  },

  removeEnemy: (id) => {
    set((state) => ({
      enemies: state.enemies.filter(e => e.id !== id)
    }));
  },

  updateEnemy: (id, updates) => {
    set((state) => ({
      enemies: state.enemies.map(e => e.id === id ? { ...e, ...updates } : e)
    }));
  },

  addProjectile: (projectile) => {
    set((state) => ({
      projectiles: [...state.projectiles, projectile]
    }));
  },

  removeProjectile: (id) => {
    set((state) => ({
      projectiles: state.projectiles.filter(p => p.id !== id)
    }));
  },

  addXPOrb: (orb) => {
    set((state) => ({
      xpOrbs: [...state.xpOrbs, orb]
    }));
  },

  removeXPOrb: (id) => {
    set((state) => ({
      xpOrbs: state.xpOrbs.filter(o => o.id !== id)
    }));
  },

  updateGameTime: (delta) => {
    const state = get();

    // Regeneração de vida
    if (state.player.stats.healthRegen > 0) {
      const regenAmount = state.player.stats.healthRegen * delta;
      get().healPlayer(regenAmount);
    }

    set({ gameTime: state.gameTime + delta });
  },

  resetGame: () => {
    set({
      gameState: 'menu',
      selectedCharacter: null,
      selectedDifficulty: null,
      enemies: [],
      projectiles: [],
      xpOrbs: [],
      gameTime: 0
    });
  },

  pauseGame: () => {
    set({ gameState: 'paused' });
  },

  resumeGame: () => {
    set({ gameState: 'playing' });
  }
}));

export default useGameStore;
