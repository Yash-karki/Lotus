
export type AnimationPhase =
  | "loading"
  | "hero"
  | "orbit"
  | "walkthrough"
  | "reception"
  | "completed"
  | "skipped";

export interface ImageSequenceConfig {
  folder: string;
  frameCount: number;
  extension: string;
  padding: number;
  cacheSize: number;
  preloadRadius: number;
  maxConcurrentRequests: number;
}

export interface AnimationState {
  phase: AnimationPhase;

  progress: number;
  currentFrame: number;
  loadingProgress: number;

  isReady: boolean;
  introPlayed: boolean;

  setPhase: (phase: AnimationPhase) => void;
  setProgress: (progress: number) => void;
  setCurrentFrame: (frame: number) => void;
  setLoadingProgress: (progress: number) => void;
  setReady: (ready: boolean) => void;
  setIntroPlayed: (played: boolean) => void;

  reset: () => void;
}
