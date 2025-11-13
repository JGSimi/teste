import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { characters } from '../data/characters';
import useGameStore from '../store/gameStore';

const Player = () => {
  const meshRef = useRef();
  const selectedCharacter = useGameStore(state => state.selectedCharacter);
  const updatePlayerPosition = useGameStore(state => state.updatePlayerPosition);
  const player = useGameStore(state => state.player);

  const character = characters[selectedCharacter];

  // Controles de movimento
  const keys = useRef({ w: false, a: false, s: false, d: false });

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();
      if (key in keys.current) {
        keys.current[key] = true;
      }
    };

    const handleKeyUp = (e) => {
      const key = e.key.toLowerCase();
      if (key in keys.current) {
        keys.current[key] = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Calcular velocidade com bônus
    const baseSpeed = player.stats.speed || character.baseStats.speed;
    const speedMultiplier = 1 + (player.stats.speedBonus || 0) + (player.stats.speed || 0);
    const speed = baseSpeed * speedMultiplier * delta * 10;

    // Movimento
    const velocity = { x: 0, z: 0 };

    if (keys.current.w) velocity.z -= speed;
    if (keys.current.s) velocity.z += speed;
    if (keys.current.a) velocity.x -= speed;
    if (keys.current.d) velocity.x += speed;

    // Normalizar diagonal
    if (velocity.x !== 0 && velocity.z !== 0) {
      const magnitude = Math.sqrt(velocity.x ** 2 + velocity.z ** 2);
      velocity.x = (velocity.x / magnitude) * speed;
      velocity.z = (velocity.z / magnitude) * speed;
    }

    // Atualizar posição
    meshRef.current.position.x += velocity.x;
    meshRef.current.position.z += velocity.z;

    // Limitar área de jogo
    const limit = 50;
    meshRef.current.position.x = Math.max(-limit, Math.min(limit, meshRef.current.position.x));
    meshRef.current.position.z = Math.max(-limit, Math.min(limit, meshRef.current.position.z));

    // Rotação suave baseada na direção
    if (velocity.x !== 0 || velocity.z !== 0) {
      meshRef.current.rotation.y += delta * 2;
    }

    // Atualizar posição no store
    updatePlayerPosition([
      meshRef.current.position.x,
      meshRef.current.position.y,
      meshRef.current.position.z
    ]);
  });

  const renderShape = () => {
    const size = 0.8;

    switch (character.shape) {
      case 'box':
        return <boxGeometry args={[size, size, size]} />;
      case 'sphere':
        return <sphereGeometry args={[size / 2, 32, 32]} />;
      case 'cone':
        return <coneGeometry args={[size / 2, size, 32]} />;
      case 'torus':
        return <torusGeometry args={[size / 2, size / 4, 16, 32]} />;
      default:
        return <boxGeometry args={[size, size, size]} />;
    }
  };

  return (
    <mesh ref={meshRef} position={player.position} castShadow>
      {renderShape()}
      <meshStandardMaterial color={character.color} metalness={0.3} roughness={0.4} />
    </mesh>
  );
};

export default Player;
