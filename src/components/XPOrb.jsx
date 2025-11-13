import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import useGameStore from '../store/gameStore';

const XPOrb = ({ orb }) => {
  const meshRef = useRef();
  const playerPosition = useGameStore(state => state.player.position);
  const removeXPOrb = useGameStore(state => state.removeXPOrb);
  const addXP = useGameStore(state => state.addXP);
  const pickupRadius = useGameStore(state => state.player.stats.pickupRadius);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Rotação
    meshRef.current.rotation.y += delta * 3;

    // Flutuar
    meshRef.current.position.y = orb.position[1] + Math.sin(state.clock.elapsedTime * 3) * 0.1;

    // Verificar distância do jogador
    const dx = playerPosition[0] - meshRef.current.position.x;
    const dz = playerPosition[2] - meshRef.current.position.z;
    const distance = Math.sqrt(dx * dx + dz * dz);

    // Atrair para o jogador se estiver próximo
    if (distance < pickupRadius) {
      const attractSpeed = delta * 15;
      meshRef.current.position.x += (dx / distance) * attractSpeed;
      meshRef.current.position.z += (dz / distance) * attractSpeed;

      // Coletar se muito próximo
      if (distance < 0.5) {
        addXP(orb.value);
        removeXPOrb(orb.id);
      }
    }
  });

  return (
    <mesh ref={meshRef} position={orb.position}>
      <sphereGeometry args={[0.15, 16, 16]} />
      <meshStandardMaterial
        color="#00ff00"
        emissive="#00ff00"
        emissiveIntensity={0.8}
        metalness={0.5}
        roughness={0.3}
      />
    </mesh>
  );
};

export default XPOrb;
