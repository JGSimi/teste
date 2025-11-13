import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import useGameStore from '../store/gameStore';
import { difficulties } from '../data/characters';
import { enemyTypes } from '../data/abilities';
import Player from './Player';
import Enemy from './Enemy';
import Projectile from './Projectile';
import XPOrb from './XPOrb';
import HUD from './HUD';

// Componente para câmera que segue o jogador
const CameraController = () => {
  const playerPosition = useGameStore(state => state.player.position);

  useFrame((state) => {
    // Câmera top-down que segue o jogador
    const targetX = playerPosition[0];
    const targetZ = playerPosition[2];

    state.camera.position.x += (targetX - state.camera.position.x) * 0.1;
    state.camera.position.z += (targetZ + 10 - state.camera.position.z) * 0.1;
    state.camera.position.y = 15;

    state.camera.lookAt(targetX, 0, targetZ);
  });

  return null;
};

// Componente para lógica do jogo
const GameLogic = () => {
  const gameState = useGameStore(state => state.gameState);
  const selectedDifficulty = useGameStore(state => state.selectedDifficulty);
  const player = useGameStore(state => state.player);
  const addEnemy = useGameStore(state => state.addEnemy);
  const addProjectile = useGameStore(state => state.addProjectile);
  const updateGameTime = useGameStore(state => state.updateGameTime);
  const pauseGame = useGameStore(state => state.pauseGame);

  const lastSpawnTime = useRef(0);
  const abilityTimers = useRef({});

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && gameState === 'playing') {
        pauseGame();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, pauseGame]);

  useFrame((state, delta) => {
    if (gameState !== 'playing') return;

    const difficulty = difficulties[selectedDifficulty];
    const currentTime = state.clock.elapsedTime;

    // Atualizar tempo do jogo
    updateGameTime(delta);

    // Sistema de spawn de inimigos
    const baseSpawnRate = 2; // segundos
    const spawnRate = baseSpawnRate / difficulty.spawnRateMultiplier;

    if (currentTime - lastSpawnTime.current > spawnRate) {
      lastSpawnTime.current = currentTime;

      // Determinar tipo de inimigo baseado no tempo
      let enemyType = enemyTypes.basic;
      const gameTime = state.clock.elapsedTime;

      if (gameTime > 180) {
        // Após 3 minutos, pode spawnar elite
        const rand = Math.random();
        if (rand < 0.2) enemyType = enemyTypes.elite;
        else if (rand < 0.5) enemyType = enemyTypes.tank;
        else if (rand < 0.8) enemyType = enemyTypes.fast;
        else enemyType = enemyTypes.basic;
      } else if (gameTime > 120) {
        // Após 2 minutos, pode spawnar tank
        const rand = Math.random();
        if (rand < 0.3) enemyType = enemyTypes.tank;
        else if (rand < 0.7) enemyType = enemyTypes.fast;
        else enemyType = enemyTypes.basic;
      } else if (gameTime > 60) {
        // Após 1 minuto, pode spawnar fast
        enemyType = Math.random() < 0.5 ? enemyTypes.fast : enemyTypes.basic;
      }

      // Spawn múltiplos inimigos
      const spawnCount = Math.min(5, Math.floor(gameTime / 30) + 1);

      for (let i = 0; i < spawnCount; i++) {
        // Posição aleatória ao redor do jogador
        const angle = Math.random() * Math.PI * 2;
        const distance = 15 + Math.random() * 10;
        const x = player.position[0] + Math.cos(angle) * distance;
        const z = player.position[2] + Math.sin(angle) * distance;

        const enemy = {
          id: `enemy-${Date.now()}-${i}-${Math.random()}`,
          ...enemyType,
          position: [x, enemyType.size / 2, z],
          health: enemyType.health * difficulty.enemyHealthMultiplier,
          maxHealth: enemyType.health * difficulty.enemyHealthMultiplier,
          currentHealth: enemyType.health * difficulty.enemyHealthMultiplier,
          damage: enemyType.damage * difficulty.enemyDamageMultiplier,
          speed: enemyType.speed * difficulty.enemySpeedMultiplier
        };

        addEnemy(enemy);
      }
    }

    // Sistema de habilidades automáticas
    player.abilities.forEach((ability, index) => {
      if (!abilityTimers.current[index]) {
        abilityTimers.current[index] = 0;
      }

      const cooldown = ability.cooldown * (1 - player.stats.cooldownReduction);

      if (currentTime - abilityTimers.current[index] > cooldown / 1000) {
        abilityTimers.current[index] = currentTime;

        if (ability.type === 'projectile') {
          // Disparar projéteis
          const projectileCount = (ability.projectileCount || 1) + player.stats.projectileCount;
          const spread = ability.spread || false;

          for (let i = 0; i < projectileCount; i++) {
            let angle;

            if (spread) {
              // Distribuir projéteis em círculo
              angle = (Math.PI * 2 / projectileCount) * i;
            } else {
              // Todos na mesma direção com pequeno offset
              angle = (i - (projectileCount - 1) / 2) * 0.2;
            }

            const speed = ability.speed * (1 + player.stats.projectileSpeed);
            const damage = ability.damage * player.stats.damage;

            const projectile = {
              id: `projectile-${Date.now()}-${i}-${Math.random()}`,
              position: [...player.position],
              velocity: {
                x: Math.cos(angle) * speed,
                z: Math.sin(angle) * speed
              },
              damage,
              piercing: ability.piercing || false,
              bounces: ability.bounces || 0,
              color: '#ffff00'
            };

            addProjectile(projectile);
          }
        } else if (ability.type === 'orbital') {
          // Projéteis orbitais (implementação simplificada como projéteis normais circulares)
          const orbitalCount = ability.orbitalCount || 3;

          for (let i = 0; i < orbitalCount; i++) {
            const angle = (Math.PI * 2 / orbitalCount) * i;
            const speed = ability.speed;
            const damage = ability.damage * player.stats.damage;

            const projectile = {
              id: `orbital-${Date.now()}-${i}-${Math.random()}`,
              position: [...player.position],
              velocity: {
                x: Math.cos(angle) * speed,
                z: Math.sin(angle) * speed
              },
              damage,
              piercing: true,
              bounces: 0,
              color: '#00ffff'
            };

            addProjectile(projectile);
          }
        }
      }
    });
  });

  return null;
};

const Game3D = () => {
  const enemies = useGameStore(state => state.enemies);
  const projectiles = useGameStore(state => state.projectiles);
  const xpOrbs = useGameStore(state => state.xpOrbs);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <HUD />

      <Canvas shadows camera={{ position: [0, 15, 10], fov: 60 }}>
        {/* Iluminação */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 20, 10]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-50}
          shadow-camera-right={50}
          shadow-camera-top={50}
          shadow-camera-bottom={-50}
        />
        <pointLight position={[0, 10, 0]} intensity={0.5} />

        {/* Chão */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[200, 200]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>

        {/* Grid visual */}
        <gridHelper args={[200, 40, '#48f', '#333']} position={[0, 0.01, 0]} />

        {/* Jogador */}
        <Player />

        {/* Inimigos */}
        {enemies.map(enemy => (
          <Enemy key={enemy.id} enemy={enemy} />
        ))}

        {/* Projéteis */}
        {projectiles.map(projectile => (
          <Projectile key={projectile.id} projectile={projectile} />
        ))}

        {/* XP Orbs */}
        {xpOrbs.map(orb => (
          <XPOrb key={orb.id} orb={orb} />
        ))}

        {/* Câmera que segue o jogador */}
        <CameraController />

        {/* Lógica do jogo */}
        <GameLogic />
      </Canvas>
    </div>
  );
};

export default Game3D;
