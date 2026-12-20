import type { RenderStats } from '../renderer';

export interface OverlayState extends RenderStats {
  readonly fps: number;
  readonly frameMs: number;
  readonly fixedUpdates: number;
  readonly stepsLastFrame: number;
}

export class DebugOverlay {
  readonly element: HTMLDivElement;

  constructor(parent: HTMLElement) {
    this.element = document.createElement('div');
    this.element.id = 'debug-overlay';
    this.element.style.cssText = [
      'position:fixed',
      'top:8px',
      'left:8px',
      'z-index:10',
      'font:12px/1.5 monospace',
      'color:#7cfc9a',
      'background:rgba(0,0,0,0.55)',
      'padding:6px 10px',
      'border-radius:4px',
      'pointer-events:none',
      'white-space:pre',
    ].join(';');
    parent.appendChild(this.element);
  }

  update(state: OverlayState): void {
    this.element.textContent = [
      'AVG1 — M0 debug',
      `FPS: ${state.fps.toFixed(1)} (${state.frameMs.toFixed(2)} ms)`,
      `draw calls: ${state.drawCalls}`,
      `triangles: ${state.triangles}`,
      `fixed updates: ${state.fixedUpdates} (+${state.stepsLastFrame} no frame)`,
    ].join('\n');
  }

  dispose(): void {
    this.element.remove();
  }
}
