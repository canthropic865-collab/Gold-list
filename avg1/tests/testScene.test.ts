import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { createTestScene, TEST_SCENE_BOX_COUNT, TEST_SCENE_SEED } from '../src/engine/scene/testScene';

function meshPositions(scene: THREE.Scene): number[] {
  const result: number[] = [];
  scene.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      result.push(object.position.x, object.position.y, object.position.z);
    }
  });
  return result;
}

function meshCount(scene: THREE.Scene): number {
  let count = 0;
  scene.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      count += 1;
    }
  });
  return count;
}

describe('createTestScene', () => {
  it('mesma seed gera o mesmo layout determinístico', () => {
    const a = createTestScene({ seed: TEST_SCENE_SEED });
    const b = createTestScene({ seed: TEST_SCENE_SEED });
    expect(meshPositions(a.scene)).toEqual(meshPositions(b.scene));
  });

  it('seeds diferentes geram layouts diferentes', () => {
    const a = createTestScene({ seed: 1 });
    const b = createTestScene({ seed: 2 });
    expect(meshPositions(a.scene)).not.toEqual(meshPositions(b.scene));
  });

  it('contém ground + boxes determinísticos e câmera perspektiva', () => {
    const { scene, camera } = createTestScene();
    expect(meshCount(scene)).toBe(TEST_SCENE_BOX_COUNT + 1);
    expect(camera).toBeInstanceOf(THREE.PerspectiveCamera);
  });
});
