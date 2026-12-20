export interface DebugSnapshot {
  readonly ready: boolean;
  readonly milestone: string;
  readonly fps: number;
  readonly drawCalls: number;
  readonly triangles: number;
  readonly fixedUpdates: number;
}

export interface DebugBridge {
  snapshot(): DebugSnapshot;
}

declare global {
  interface Window {
    __AVG1__?: DebugBridge;
  }
}

export function installDebugBridge(getSnapshot: () => DebugSnapshot): void {
  window.__AVG1__ = { snapshot: getSnapshot };
}
