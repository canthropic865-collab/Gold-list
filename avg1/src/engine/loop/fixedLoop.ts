export interface FixedLoopOptions {
  readonly deltaSeconds?: number;
  readonly maxStepsPerFrame?: number;
}

export interface FixedLoopFrame {
  readonly steps: number;
  readonly alpha: number;
}

const DEFAULT_DELTA_SECONDS = 1 / 60;
const DEFAULT_MAX_STEPS_PER_FRAME = 5;

export class FixedLoop {
  readonly deltaSeconds: number;
  readonly maxStepsPerFrame: number;
  private accumulatorSeconds = 0;
  private lastTimeMs: number | null = null;
  private stepsTotal = 0;

  constructor(options: FixedLoopOptions = {}) {
    this.deltaSeconds = options.deltaSeconds ?? DEFAULT_DELTA_SECONDS;
    this.maxStepsPerFrame = options.maxStepsPerFrame ?? DEFAULT_MAX_STEPS_PER_FRAME;
    if (this.deltaSeconds <= 0) {
      throw new Error('deltaSeconds deve ser > 0');
    }
    if (this.maxStepsPerFrame < 1) {
      throw new Error('maxStepsPerFrame deve ser >= 1');
    }
  }

  get totalSteps(): number {
    return this.stepsTotal;
  }

  reset(): void {
    this.accumulatorSeconds = 0;
    this.lastTimeMs = null;
    this.stepsTotal = 0;
  }

  frame(nowMs: number): FixedLoopFrame {
    if (this.lastTimeMs === null) {
      this.lastTimeMs = nowMs;
      return { steps: 0, alpha: 0 };
    }
    const elapsedMs = Math.max(0, nowMs - this.lastTimeMs);
    this.lastTimeMs = nowMs;
    this.accumulatorSeconds += elapsedMs / 1000;
    const maxAccumulator = this.deltaSeconds * this.maxStepsPerFrame;
    if (this.accumulatorSeconds > maxAccumulator) {
      this.accumulatorSeconds = maxAccumulator;
    }
    let steps = 0;
    while (this.accumulatorSeconds >= this.deltaSeconds && steps < this.maxStepsPerFrame) {
      this.accumulatorSeconds -= this.deltaSeconds;
      steps += 1;
    }
    this.stepsTotal += steps;
    return { steps, alpha: this.accumulatorSeconds / this.deltaSeconds };
  }
}
