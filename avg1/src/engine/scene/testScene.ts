import * as THREE from 'three';
import { mulberry32 } from '../../world/rng';

export interface TestSceneOptions {
  readonly seed?: number;
}

export interface TestScene {
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
}

export const TEST_SCENE_SEED = 1337;
export const TEST_SCENE_BOX_COUNT = 24;

export function createTestScene(options: TestSceneOptions = {}): TestScene {
  const random = mulberry32(options.seed ?? TEST_SCENE_SEED);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0e14);
  scene.fog = new THREE.Fog(0x0b0e14, 30, 90);

  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
  camera.position.set(14, 8, 14);

  const hemisphere = new THREE.HemisphereLight(0x8899bb, 0x080810, 0.6);
  scene.add(hemisphere);

  const sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.position.set(20, 30, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -30;
  sun.shadow.camera.right = 30;
  sun.shadow.camera.top = 30;
  sun.shadow.camera.bottom = -30;
  scene.add(sun);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(120, 120),
    new THREE.MeshStandardMaterial({ color: 0x1c2230, roughness: 0.95 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
  for (let i = 0; i < TEST_SCENE_BOX_COUNT; i += 1) {
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(random(), 0.55, 0.5),
      roughness: 0.4,
      metalness: 0.15,
    });
    const mesh = new THREE.Mesh(boxGeometry, material);
    const width = 0.5 + random() * 1.5;
    const height = 0.5 + random() * 2.5;
    const depth = 0.5 + random() * 1.5;
    mesh.scale.set(width, height, depth);
    mesh.position.set((random() - 0.5) * 40, height / 2, (random() - 0.5) * 40);
    mesh.rotation.y = random() * Math.PI;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  return { scene, camera };
}
