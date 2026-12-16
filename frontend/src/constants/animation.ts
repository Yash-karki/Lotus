export const ORBIT_CONFIG = {
  src: "/animations/orbit/orbit.mp4",
  poster: "/animations/orbit/poster.webp",

  loadingTimeout: 15000,
  playbackTimeout: 20000,
} as const;

export const WALKTHROUGH_CONFIG = {
  desktopPath: "/animations/walkthrough/desktop",
  mobilePath: "/animations/walkthrough/mobile",

  videoPath: "/animations/walkthrough/walkthrough.mp4",

  // Total combined orbit and walkthrough frames.
  // Verify after running the extraction script.
  frameCount: 480,

  extension: "webp",
  padding: 4,

  // Cinematic scroll distance: 800vh.
  scrollDistance: 8,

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

  // Replace with actual extraction output.
  orbitEnd: 0.5,

  receptionRevealStart: 0.9,
  receptionRevealEnd: 0.98,
} as const;

export const ANIMATION_FALLBACKS = {
  exterior: "/images/hotel/exterior/front.webp",
  entrance: "/images/hotel/entrance/main.webp",
  lobby: "/images/hotel/lobby/main.webp",
  reception: "/images/hotel/reception/main.webp",
} as const;
