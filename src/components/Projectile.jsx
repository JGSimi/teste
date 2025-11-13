import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import useGameStore from '../store/gameStore';

const Projectile = ({ projectile }) => {
  const meshRef = useRef();
  const removeProjectile = useGameStore(state => state.removeProjectile);
  const enemies = useGameStore(state => state.enemies);
  const updateEnemy = useGameStore(state => state.updateEnemy);
  const removeEnemy = useGameStore(state => state.removeEnemy);
  const addXPOrb = useGameStore(state => state.addXPOrb);
  const player = useGameStore(state => state.player);

  const hitEnemies = useRef(new Set());
  const bounceCount = useRef(0);
  const velocity = useRef(projectile.velocity);
  const lifetime = useRef(0);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    lifetime.current += delta;

    // Remover após 5 segundos
    if (lifetime.current > 5) {
      removeProjectile(projectile.id);
      return;
    }

    // Mover projétil
    meshRef.current.position.x += velocity.current.x * delta;
    meshRef.current.position.z += velocity.current.z * delta;

    // Rotação
    meshRef.current.rotation.x += delta * 10;
    meshRef.current.rotation.y += delta * 10;

    // Verificar colisão com inimigos
    enemies.forEach(enemy => {
      if (!enemy.position) return;

      // Pular inimigos já atingidos se não perfura
      if (!projectile.piercing && hitEnemies.current.has(enemy.id)) return;

      const dx = meshRef.current.position.x - enemy.position[0];
      const dz = meshRef.current.position.z - enemy.position[2];
      const distance = Math.sqrt(dx * dx + dz * dz);

      if (distance < 0.7) {
        hitEnemies.current.add(enemy.id);

        // Aplicar dano
        const newHealth = enemy.currentHealth - projectile.damage;

        if (newHealth <= 0) {
          // Inimigo morreu - soltar XP
          addXPOrb({
            id: `xp-${Date.now()}-${Math.random()}`,
            position: [...enemy.position],
            value: enemy.xp
          });
          removeEnemy(enemy.id);
        } else {
          updateEnemy(enemy.id, { currentHealth: newHealth });
        }

        // Remover projétil se não perfura
        if (!projectile.piercing) {
          // Verificar ricochete
          if (projectile.bounces && bounceCount.current < projectile.bounces) {
            bounceCount.current++;
            // Inverter direção
            velocity.current.x *= -1;
            velocity.current.z *= -1;
            hitEnemies.current.clear();
          } else {
            removeProjectile(projectile.id);
          }
        }
      }
    });

    // Verificar limites do mapa
    const limit = 60;
    if (
      Math.abs(meshRef.current.position.x) > limit ||
      Math.abs(meshRef.current.position.z) > limit
    ) {
      if (projectile.bounces && bounceCount.current < projectile.bounces) {
        bounceCount.current++;
        // Ricochete nas bordas
        if (Math.abs(meshRef.current.position.x) > limit) {
          velocity.current.x *= -1;
        }
        if (Math.abs(meshRef.current.position.z) > limit) {
          velocity.current.z *= -1;
        }
        hitEnemies.current.clear();
      } else {
        removeProjectile(projectile.id);
      }
    }
  });

  return (
    <mesh ref={meshRef} position={projectile.position}>
      <boxGeometry args={[0.3, 0.3, 0.3]} />
      <meshStandardMaterial
        color={projectile.color || '#ffff00'}
        emissive={projectile.color || '#ffff00'}
        emissiveIntensity={0.5}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  );
};

export default Projectile;
