import { describe, expect, it } from 'vitest';
import { FixedLoop } from '../src/engine/loop/fixedLoop';

describe('FixedLoop', () => {
  it('não executa passo no primeiro frame', () => {
    const loop = new FixedLoop();
    expect(loop.frame(1000)).toEqual({ steps: 0, alpha: 0 });
  });

  it('executa passos fixos com accumulator e mantém resto para interpolação', () => {
    const loop = new FixedLoop({ deltaSeconds: 0.1 });
    loop.frame(0);
    const result = loop.frame(250);
    expect(result.steps).toBe(2);
    expect(result.alpha).toBeCloseTo(0.5, 5);
    expect(loop.totalSteps).toBe(2);
  });

  it('é determinístico para a mesma sequência de timestamps', () => {
    const run = (): number[] => {
      const loop = new FixedLoop({ deltaSeconds: 1 / 60 });
      const steps: number[] = [];
      let now = 0;
      for (let i = 0; i < 120; i += 1) {
        now += 16.7;
        steps.push(loop.frame(now).steps);
      }
      return steps;
    };
    expect(run()).toEqual(run());
  });

  it('limita passos por frame (proteção contra spiral of death)', () => {
    const loop = new FixedLoop({ deltaSeconds: 0.1, maxStepsPerFrame: 3 });
    loop.frame(0);
    const result = loop.frame(10_000);
    expect(result.steps).toBeGreaterThan(0);
    expect(result.steps).toBeLessThanOrEqual(3);
  });

  it('ignora timestamps no passado', () => {
    const loop = new FixedLoop();
    loop.frame(1000);
    const result = loop.frame(500);
    expect(result.steps).toBe(0);
    expect(result.alpha).toBe(0);
  });

  it('reset zera o estado do loop', () => {
    const loop = new FixedLoop();
    loop.frame(0);
    loop.frame(100);
    loop.reset();
    expect(loop.totalSteps).toBe(0);
    expect(loop.frame(5000)).toEqual({ steps: 0, alpha: 0 });
  });

  it('rejeita configurações inválidas', () => {
    expect(() => new FixedLoop({ deltaSeconds: 0 })).toThrow();
    expect(() => new FixedLoop({ maxStepsPerFrame: 0 })).toThrow();
  });
});
