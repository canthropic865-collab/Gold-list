import { installDebugBridge } from './debug/bridge';
import type { DebugSnapshot } from './debug/bridge';
import { DebugOverlay } from './engine/debug/overlay';
import { FixedLoop } from './engine/loop/fixedLoop';
import { GameRenderer } from './engine/renderer';
import type { RenderStats } from './engine/renderer';
import { createTestScene } from './engine/scene/testScene';

const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas');
if (canvas === null) {
  throw new Error('canvas #game-canvas não encontrado');
}

const renderer = new GameRenderer(canvas);
const { scene, camera } = createTestScene();
const overlay = new DebugOverlay(document.body);
const loop = new FixedLoop({ deltaSeconds: 1 / 60, maxStepsPerFrame: 5 });

function resize(): void {
  const width = window.innerWidth;
  const height = window.innerHeight;
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

let frames = 0;
let fpsWindowStart = performance.now();
let fps = 0;
let frameMs = 0;
let lastStats: RenderStats = { drawCalls: 0, triangles: 0, geometries: 0, textures: 0 };

installDebugBridge((): DebugSnapshot => ({
  ready: true,
  milestone: 'M0',
  fps,
  drawCalls: lastStats.drawCalls,
  triangles: lastStats.triangles,
  fixedUpdates: loop.totalSteps,
}));

function frame(nowMs: number): void {
  const frameStart = performance.now();
  const { steps, alpha } = loop.frame(nowMs);

  const simTime = (loop.totalSteps + alpha) * loop.deltaSeconds;
  const orbit = simTime * 0.15;
  camera.position.set(Math.cos(orbit) * 16, 8, Math.sin(orbit) * 16);
  camera.lookAt(0, 1, 0);

  const stats = renderer.render(scene, camera);
  lastStats = stats;

  frames += 1;
  const elapsedMs = nowMs - fpsWindowStart;
  if (elapsedMs >= 500) {
    fps = (frames * 1000) / elapsedMs;
    frames = 0;
    fpsWindowStart = nowMs;
  }
  frameMs = performance.now() - frameStart;

  overlay.update({
    fps,
    frameMs,
    drawCalls: stats.drawCalls,
    triangles: stats.triangles,
    geometries: stats.geometries,
    textures: stats.textures,
    fixedUpdates: loop.totalSteps,
    stepsLastFrame: steps,
  });

  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
