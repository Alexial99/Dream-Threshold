type BridgeListener<T = unknown> = (payload: T) => void;

export type BridgeEvents = {
  'preload-progress': { progress: number };
  'scene-changed': { sceneKey: string };
  'game-ready': undefined;
};

// ReactBridge — шина событий между Phaser (canvas) и React (UI)
class ReactBridge {
  private listeners = new Map<string, Set<BridgeListener>>();

  on<K extends keyof BridgeEvents>(
    event: K,
    listener: BridgeListener<BridgeEvents[K]>,
  ): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(listener as BridgeListener);
    return () => this.off(event, listener);
  }

  off<K extends keyof BridgeEvents>(
    event: K,
    listener: BridgeListener<BridgeEvents[K]>,
  ): void {
    this.listeners.get(event)?.delete(listener as BridgeListener);
  }

  emit<K extends keyof BridgeEvents>(event: K, payload: BridgeEvents[K]): void {
    this.listeners.get(event)?.forEach((listener) => {
      listener(payload);
    });
  }
}

export const reactBridge = new ReactBridge();
