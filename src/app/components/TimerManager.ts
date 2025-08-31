export type TimerState = "idle" | "running" | "paused" | "finished";

export interface TimerOptions {
  // милисекунды
  duration: number;
  onTick?: (remainingTime: number) => void;
  onFinish?: () => void;
  onStateChange?: () => void;
}

export class TimerManager {
  private duration: number;
  private remainingTime: number;
  private startTime: number | null = null;
  private pauseTime: number | null = null;
  private timerId: NodeJS.Timeout | null = null;
  private state: TimerState = "idle";

  private onTick?: (remainingTime: number) => void;
  private onFinish?: () => void;
  private onStateChange?: (state: TimerState) => void;

  constructor(options: TimerOptions) {
    this.duration = options.duration;
    this.remainingTime = options.duration;
    this.onTick = options.onTick;
    this.onFinish = options.onFinish;
    this.onStateChange = options.onStateChange;
  }

  pause(): void {
    if (this.state !== "running") return;

    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }

    this.pauseTime = Date.now();
    this.setState("paused");
  }

  stop(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }

    this.startTime = null;
    this.pauseTime = null;
    this.remainingTime = this.duration;
    this.setState("idle");
  }

  start() {
    if (this.state === "running") return;

    if (this.state === "paused" && this.pauseTime) {
      const pausedDuration = Date.now() - this.pauseTime;
      this.pauseTime += pausedDuration;
    } else {
      // Запуск
      this.startTime = Date.now();
      this.remainingTime = this.duration;
    }

    this.state = "running";
    this.pauseTime = null;

    this.timerId = setInterval(() => {
      const elapsed = Date.now() - this.startTime;
      this.pauseTime = Math.max(0, this.duration - elapsed);

      if (this.onTick) {
        this.onTick(this.remainingTime);
      }

      if (this.remainingTime <= 0) {
        this.finish();
      }
    }, 1000);
  }

  private finish(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }

    this.remainingTime = 0;
    this.setState("finished");

    if (this.onFinish) {
      this.onFinish();
    }
  }

  private setState(newState: TimerState): void {
    this.state = newState;
    if (this.onStateChange) {
      this.onStateChange(newState);
    }
  }

  getRemainingTime(): number {
    return this.remainingTime;
  }

  getState(): TimerState {
    return this.state;
  }

  getFormattedTime(): string {
    const seconds = Math.ceil(this.remainingTime / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
  }

  setDuration(duration: number): void {
    this.duration = duration;
    if (this.state === "idle") {
      this.remainingTime = duration;
    }
  }

  destroy(): void {
    this.stop();
    this.onTick = undefined;
    this.onFinish = undefined;
    this.onStateChange = undefined;
  }
}
