import { useGameStore } from '@/store/gameStore';
import { MainMenu } from '@/ui/components/MainMenu/MainMenu';
import { GameScreen } from '@/ui/components/GameScreen/GameScreen';

export function App() {
  const screen = useGameStore((s) => s.screen);

  return screen === 'menu' ? <MainMenu /> : <GameScreen />;
}
