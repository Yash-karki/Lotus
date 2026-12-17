export const ORBIT_CONFIG = {
  src: "/animations/orbit/orbit.mp4",
  poster: "/animations/orbit/poster.webp",

  loadingTimeout: 15000,
  playbackTimeout: 20000,
} as const;

export const WALKTHROUGH_CONFIG = {
  desktopPath: "/animations/walkthrough/desktop",
  mobilePath: "/animations/walkthrough/mobile",

  poster: "/animations/walkthrough/poster.webp",

  videoPath: "/animations/walkthrough/walkthrough.mp4",

  // Frames from walkthrough.mp4 only.
  // Verify after running the extraction script.
  frameCount: 240,

  extension: "webp",
  padding: 4,

  // Cinematic scroll distance: 400vh.
  scrollDistance: 4,

  // Direct scroll synchronization.
  scrub: true,

  // Initial frame loading.
  preloadCount: 20,

  // Preload nearby frames.
  preloadRadius: 16,

  // Memory-optimized frame cache.
  cacheSize: 48,
  mobileCacheSize: 24,

  // Parallel image loading.
  maxConcurrentRequests: 6,

  // Responsive configuration.
  mobileBreakpoint: 768,

  // High-resolution canvas rendering.
  maxPixelRatio: 1.5,
} as const;

export const ANIMATION_TRANSITIONS = {
  heroFadeStart: 0.01,
  heroFadeEnd: 0.08,

  receptionRevealStart: 0.8,
  receptionRevealEnd: 0.96,
} as const;

export const ANIMATION_FALLBACKS = {
  exterior: "/images/hotel/exterior/front.webp",
  entrance: "/images/hotel/entrance/main.webp",
  lobby: "/images/hotel/lobby/main.webp",
  reception: "/images/hotel/reception/main.webp",
} as const;
