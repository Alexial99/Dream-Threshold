import { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { createPhaserConfig } from '../config';
import { useGameStore } from '@/store/gameStore';

interface PhaserGameProps {
  onExit?: () => void;
}

// PhaserGame — React-обёртка: создаёт/уничтожает Phaser.Game при mount/unmount
export function PhaserGame({ onExit }: PhaserGameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);
  const screen = useGameStore((s) => s.screen);

  useEffect(() => {
    if (screen !== 'game' || !containerRef.current || gameRef.current) {
      return;
    }

    const parent = containerRef.current;
    gameRef.current = new Phaser.Game(createPhaserConfig(parent));

    const handleResize = () => {
      gameRef.current?.scale.resize(parent.clientWidth, parent.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      gameRef.current?.destroy(true);
      gameRef.current = null;
    };
  }, [screen]);

  useEffect(() => {
    if (screen === 'menu' && gameRef.current) {
      gameRef.current.destroy(true);
      gameRef.current = null;
      onExit?.();
    }
  }, [screen, onExit]);

  return <div ref={containerRef} className="phaser-container" />;
}
