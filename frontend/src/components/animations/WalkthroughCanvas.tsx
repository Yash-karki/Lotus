
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";

import { gsap } from "@/lib/gsap";

import {
  resizeCanvas,
  drawImageCover,
} from "@/lib/canvas";

import {
  WALKTHROUGH_CONFIG,
  ANIMATION_TRANSITIONS,
} from "@/constants/animation";

import {
  useImageSequence,
} from "@/hooks/useImageSequence";

import {
  useScrollAnimation,
} from "@/hooks/useScrollAnimation";

import {
  useAnimationStore,
} from "@/store/animationStore";

import type {
  AnimationPhase,
} from "@/types/animation";

import HeroSection from
  "@/components/home/HeroSection";

import ReceptionReveal from
  "@/components/animations/ReceptionReveal";

interface WalkthroughCanvasProps {
  sectionRef: RefObject<HTMLElement | null>;

  enabled: boolean;
  mobile: boolean;

  onReady: () => void;
  onError: () => void;
}

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

function rangeProgress(
  value: number,
  start: number,
  end: number
) {
  return clamp(
    (value - start) / (end - start)
  );
}

export default function WalkthroughCanvas({
  sectionRef,
  enabled,
  mobile,
  onReady,
  onError,
}: WalkthroughCanvasProps) {
  const viewportRef =
    useRef<HTMLDivElement>(null);

  const canvasRef =
    useRef<HTMLCanvasElement>(null);

  const heroRef =
    useRef<HTMLDivElement>(null);

  const receptionRef =
    useRef<HTMLDivElement>(null);

  const gradientRef =
    useRef<HTMLDivElement>(null);

  const currentImage =
    useRef<HTMLImageElement | null>(null);

  const requestedFrame = useRef(0);

  const previousFrame = useRef(0);

  const renderedFrame = useRef(-1);

  const lastPhase =
    useRef<AnimationPhase>("loading");

  const requestVersion = useRef(0);

  const [firstFrameReady, setFirstFrameReady] =
    useState(false);

  const config = WALKTHROUGH_CONFIG;

  const {
    getFrame,
    loadFrame,
    getNearestFrame,
    preloadAround,
  } = useImageSequence({
    folder: mobile
      ? config.mobilePath
      : config.desktopPath,

    frameCount: config.frameCount,
    extension: config.extension,
    padding: config.padding,

    cacheSize: mobile
      ? config.mobileCacheSize
      : config.cacheSize,

    preloadRadius: mobile
      ? 5
      : config.preloadRadius,

    maxConcurrentRequests:
      config.maxConcurrentRequests,
  });

  const drawFrame = useCallback(
    (
      image: HTMLImageElement,
      index: number
    ) => {
      const canvas = canvasRef.current;

      if (!canvas) return;

      currentImage.current = image;
      renderedFrame.current = index;

      drawImageCover(canvas, image);
    },
    []
  );

  // Maintain canvas resolution when the
  // viewport changes.
  useEffect(() => {
    const viewport = viewportRef.current;
    const canvas = canvasRef.current;

    if (!viewport || !canvas) return;

    function resize() {
      if (!viewport || !canvas) return;

      resizeCanvas(
        canvas,
        viewport.clientWidth,
        viewport.clientHeight,
        config.maxPixelRatio
      );

      if (currentImage.current) {
        drawImageCover(
          canvas,
          currentImage.current
        );
      }
    }

    resize();

    const observer =
      new ResizeObserver(resize);

    observer.observe(viewport);

    return () => observer.disconnect();
  }, [config.maxPixelRatio]);

  // Load essential starting frames.
  useEffect(() => {
    let cancelled = false;

    requestedFrame.current = 0;
    renderedFrame.current = -1;

    const store =
      useAnimationStore.getState();

    store.setLoadingProgress(0);

    async function initialize() {
      const firstImage =
        await loadFrame(0, true);

      if (cancelled) return;

      if (!firstImage) {
        onError();
        return;
      }

      drawFrame(firstImage, 0);

      store.setLoadingProgress(20);

      const count = Math.min(
        config.preloadCount,
        config.frameCount
      );

      let completed = 1;

      const requests = [];

      for (
        let index = 1;
        index < count;
        index++
      ) {
        requests.push(
          loadFrame(index).then(() => {
            if (cancelled) return;

            completed++;

            store.setLoadingProgress(
              20 + (completed / count) * 80
            );
          })
        );
      }

      await Promise.all(requests);

      if (cancelled) return;

      store.setLoadingProgress(100);

      setFirstFrameReady(true);

      onReady();
    }

    void initialize();

    return () => {
      cancelled = true;
    };
  }, [
    loadFrame,
    drawFrame,
    config.preloadCount,
    config.frameCount,
    onReady,
    onError,
  ]);

  const renderFrame = useCallback(
    (index: number) => {
      requestedFrame.current = index;

      const version =
        ++requestVersion.current;

      const direction =
        index >= previousFrame.current
          ? 1
          : -1;

      previousFrame.current = index;

      const cached = getFrame(index);

      if (cached) {
        if (
          renderedFrame.current !== index
        ) {
          drawFrame(cached, index);
        }
      } else {
        const nearest =
          getNearestFrame(index);

        if (
          nearest &&
          Math.abs(nearest.index - index) <= 3 &&
          renderedFrame.current !==
            nearest.index
        ) {
          drawFrame(
            nearest.image,
            nearest.index
          );
        }

        void loadFrame(index, true).then(
          (image) => {
            if (
              image &&
              version === requestVersion.current &&
              requestedFrame.current === index
            ) {
              drawFrame(image, index);
            }
          }
        );
      }

      preloadAround(index, direction);
    },
    [
      getFrame,
      loadFrame,
      getNearestFrame,
      drawFrame,
      preloadAround,
    ]
  );

  const renderProgress = useCallback(
    (rawProgress: number) => {
      const progress = clamp(rawProgress);

      const index = Math.round(
        progress *
          (config.frameCount - 1)
      );

      renderFrame(index);

      // Fade out the initial hero text.
      const heroOpacity =
        1 -
        rangeProgress(
          progress,
          ANIMATION_TRANSITIONS.heroFadeStart,
          ANIMATION_TRANSITIONS.heroFadeEnd
        );

      if (heroRef.current) {
        gsap.set(heroRef.current, {
          autoAlpha: heroOpacity,
          y: -30 * (1 - heroOpacity),
        });
      }

      // Reveal the reception text.
      const receptionOpacity =
        rangeProgress(
          progress,
          ANIMATION_TRANSITIONS.receptionRevealStart,
          ANIMATION_TRANSITIONS.receptionRevealEnd
        );

      if (receptionRef.current) {
        gsap.set(receptionRef.current, {
          autoAlpha: receptionOpacity,
          y: 30 * (1 - receptionOpacity),
        });
      }

      if (gradientRef.current) {
        gsap.set(gradientRef.current, {
          opacity: Math.max(
            0.2,
            heroOpacity,
            receptionOpacity
          ),
        });
      }

      let phase: AnimationPhase;

      if (progress === 0) {
        phase = "hero";
      } else if (
        progress <
        ANIMATION_TRANSITIONS.orbitEnd
      ) {
        phase = "orbit";
      } else if (
        progress <
        ANIMATION_TRANSITIONS.receptionRevealStart
      ) {
        phase = "walkthrough";
      } else if (progress < 1) {
        phase = "reception";
      } else {
        phase = "completed";
      }

      const store =
        useAnimationStore.getState();

      if (lastPhase.current !== phase) {
        lastPhase.current = phase;

        store.setPhase(phase);
      }

      store.setProgress(progress);

      store.setCurrentFrame(index);
    },
    [config.frameCount, renderFrame]
  );

  useScrollAnimation({
    sectionRef,

    enabled:
      enabled && firstFrameReady,

    scrollDistance:
      config.scrollDistance,

    onProgress: renderProgress,
  });

  return (
    <div
      ref={viewportRef}
      className="
        absolute inset-0
        overflow-hidden
        bg-[#121310]
      "
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="
          absolute inset-0
          block h-full w-full
        "
      />

      <div
        ref={gradientRef}
        className="
          pointer-events-none
          absolute inset-0 z-10
        "
        style={{
          background:
            "linear-gradient(" +
            "180deg," +
            "rgba(0,0,0,0.30) 0%," +
            "transparent 35%," +
            "transparent 50%," +
            "rgba(0,0,0,0.75) 100%)",
        }}
      />

      <HeroSection
        ref={heroRef}
        visible
        showScrollIndicator
      />

      <ReceptionReveal
        ref={receptionRef}
      />
    </div>
  );
}
