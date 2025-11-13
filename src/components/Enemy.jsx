import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import useGameStore from '../store/gameStore';

const Enemy = ({ enemy }) => {
  const meshRef = useRef();
  const playerPosition = useGameStore(state => state.player.position);
  const damagePlayer = useGameStore(state => state.damagePlayer);
  const removeEnemy = useGameStore(state => state.removeEnemy);
  const updateEnemy = useGameStore(state => state.updateEnemy);

  const lastDamageTime = useRef(0);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Mover em direção ao jogador
    const dx = playerPosition[0] - meshRef.current.position.x;
    const dz = playerPosition[2] - meshRef.current.position.z;
    const distance = Math.sqrt(dx * dx + dz * dz);

    if (distance > 0.5) {
      const speed = enemy.speed * delta * 2;
      meshRef.current.position.x += (dx / distance) * speed;
      meshRef.current.position.z += (dz / distance) * speed;
    } else {
      // Colidir com jogador e causar dano
      const currentTime = state.clock.elapsedTime;
      if (currentTime - lastDamageTime.current > 1) {
        damagePlayer(enemy.damage);
        lastDamageTime.current = currentTime;
      }
    }

    // Rotação
    meshRef.current.rotation.y += delta * 2;

    // Atualizar posição no store
    updateEnemy(enemy.id, {
      position: [
        meshRef.current.position.x,
        meshRef.current.position.y,
        meshRef.current.position.z
      ]
    });
  });

  const renderShape = () => {
    const size = enemy.size || 0.5;

    switch (enemy.shape) {
      case 'box':
        return <boxGeometry args={[size, size, size]} />;
      case 'sphere':
        return <sphereGeometry args={[size / 2, 16, 16]} />;
      case 'cone':
        return <coneGeometry args={[size / 2, size, 16]} />;
      case 'octahedron':
        return <octahedronGeometry args={[size / 2]} />;
      default:
        return <sphereGeometry args={[size / 2, 16, 16]} />;
    }
  };

  // Barra de vida
  const healthPercentage = enemy.currentHealth / enemy.maxHealth;

  return (
    <group position={enemy.position}>
      <mesh ref={meshRef} castShadow>
        {renderShape()}
        <meshStandardMaterial color={enemy.color} metalness={0.5} roughness={0.5} />
      </mesh>

      {/* Barra de vida */}
      <mesh position={[0, enemy.size * 0.8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.6, 0.08]} />
        <meshBasicMaterial color="#000" transparent opacity={0.5} />
      </mesh>
      <mesh position={[0, enemy.size * 0.81, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.6 * healthPercentage, 0.06]} />
        <meshBasicMaterial color={healthPercentage > 0.5 ? '#0f0' : healthPercentage > 0.25 ? '#ff0' : '#f00'} />
      </mesh>
    </group>
  );
};

export default Enemy;
