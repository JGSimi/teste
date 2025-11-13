export const upgrades = [
  {
    id: 'health_boost',
    name: 'Vida Máxima +20',
    description: 'Aumenta sua vida máxima em 20 pontos',
    type: 'stat',
    effect: 'maxHealth',
    value: 20
  },
  {
    id: 'speed_boost',
    name: 'Velocidade +15%',
    description: 'Aumenta sua velocidade de movimento em 15%',
    type: 'stat',
    effect: 'speed',
    value: 0.15
  },
  {
    id: 'damage_boost',
    name: 'Dano +20%',
    description: 'Aumenta todo seu dano em 20%',
    type: 'stat',
    effect: 'damage',
    value: 0.20
  },
  {
    id: 'projectile_speed',
    name: 'Velocidade de Projéteis +25%',
    description: 'Seus projéteis se movem 25% mais rápido',
    type: 'stat',
    effect: 'projectileSpeed',
    value: 0.25
  },
  {
    id: 'cooldown_reduction',
    name: 'Recarga -15%',
    description: 'Reduz o tempo de recarga de habilidades em 15%',
    type: 'stat',
    effect: 'cooldownReduction',
    value: 0.15
  },
  {
    id: 'extra_projectile',
    name: 'Projétil Extra',
    description: 'Dispara um projétil adicional',
    type: 'stat',
    effect: 'projectileCount',
    value: 1
  },
  {
    id: 'area_increase',
    name: 'Área de Efeito +30%',
    description: 'Aumenta o tamanho de áreas de efeito',
    type: 'stat',
    effect: 'areaSize',
    value: 0.30
  },
  {
    id: 'pickup_radius',
    name: 'Alcance de Coleta +40%',
    description: 'Coleta XP de mais longe',
    type: 'stat',
    effect: 'pickupRadius',
    value: 0.40
  },
  {
    id: 'lifesteal',
    name: 'Roubo de Vida',
    description: 'Recupera 5% do dano causado como vida',
    type: 'stat',
    effect: 'lifesteal',
    value: 0.05
  },
  {
    id: 'thorns',
    name: 'Espinhos',
    description: 'Reflete 30% do dano recebido',
    type: 'stat',
    effect: 'thorns',
    value: 0.30
  },
  // Novas habilidades
  {
    id: 'rocket_barrage',
    name: 'Barragem de Foguetes',
    description: 'Dispara múltiplos foguetes em área',
    type: 'ability',
    ability: {
      name: 'Barragem de Foguetes',
      type: 'projectile',
      damage: 25,
      speed: 6,
      cooldown: 2500,
      projectileCount: 8,
      piercing: false,
      spread: true
    }
  },
  {
    id: 'lightning_chain',
    name: 'Corrente de Raios',
    description: 'Raio que salta entre inimigos',
    type: 'ability',
    ability: {
      name: 'Corrente de Raios',
      type: 'chain',
      damage: 30,
      cooldown: 3000,
      chainCount: 5,
      range: 10
    }
  },
  {
    id: 'force_field',
    name: 'Campo de Força',
    description: 'Cria um escudo que absorve dano',
    type: 'ability',
    ability: {
      name: 'Campo de Força',
      type: 'shield',
      shield: 50,
      cooldown: 8000,
      duration: 5000
    }
  },
  {
    id: 'black_hole',
    name: 'Buraco Negro',
    description: 'Atrai e causa dano aos inimigos',
    type: 'ability',
    ability: {
      name: 'Buraco Negro',
      type: 'aura',
      damage: 15,
      cooldown: 5000,
      radius: 8,
      duration: 3000,
      pullForce: 5
    }
  },
  {
    id: 'time_slow',
    name: 'Distorção Temporal',
    description: 'Desacelera inimigos próximos',
    type: 'ability',
    ability: {
      name: 'Distorção Temporal',
      type: 'debuff',
      cooldown: 10000,
      radius: 10,
      duration: 4000,
      slowAmount: 0.5
    }
  }
];

export const enemyTypes = {
  basic: {
    id: 'basic',
    shape: 'sphere',
    color: '#ff6666',
    health: 20,
    damage: 5,
    speed: 3,
    xp: 5,
    size: 0.5
  },
  fast: {
    id: 'fast',
    shape: 'cone',
    color: '#66ff66',
    health: 15,
    damage: 3,
    speed: 6,
    xp: 8,
    size: 0.4
  },
  tank: {
    id: 'tank',
    shape: 'box',
    color: '#6666ff',
    health: 50,
    damage: 8,
    speed: 2,
    xp: 15,
    size: 0.8
  },
  elite: {
    id: 'elite',
    shape: 'octahedron',
    color: '#ff66ff',
    health: 80,
    damage: 12,
    speed: 4,
    xp: 30,
    size: 1.0
  }
};
