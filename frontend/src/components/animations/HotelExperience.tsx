"use client";

import { useEffect, useRef } from "react";

import Image from "next/image";
import useMediaQuery from "@/hooks/useMediaQuery";
import useReducedMotion from "@/hooks/useReducedMotion";

import { WALKTHROUGH_CONFIG, ORBIT_CONFIG } from "@/constants/animation";

import { useAnimationStore } from "@/store/animationStore";

import { useSmoothScroll } from "@/providers/SmoothScrollProvider";

import WalkthroughCanvas from "@/components/animations/WalkthroughCanvas";

import AnimationLoader from "@/components/animations/AnimationLoader";

import HeroSection from "@/components/home/HeroSection";

function activateExperience() {
  useAnimationStore.setState({
    isReady: true,
    phase: "hero",
    introPlayed: true,
  });
}

function skipExperience() {
  useAnimationStore.setState({
    isReady: true,
    phase: "skipped",
    introPlayed: true,
  });
}

function handleError() {
  console.error("Unable to load LOTUS animation frames.");
  skipExperience();
}

export default function HotelExperience() {
  const sectionRef = useRef<HTMLElement>(null);

  const mobile = useMediaQuery(
    `(width < ${WALKTHROUGH_CONFIG.mobileBreakpoint}px)`,
  );
  const reducedMotion = useReducedMotion();

  const mode = useAnimationStore((state) => {
    if (state.phase === "loading") return "loading";
    if (state.phase === "skipped") return "static";
    return "interactive";
  });

  const loadingProgress = useAnimationStore((state) => state.loadingProgress);

  const { ready, start, stop, scrollTo, refresh } = useSmoothScroll();

  useEffect(() => {
    useAnimationStore.getState().reset();
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      skipExperience();
    }
  }, [reducedMotion]);

  // Prevent scrolling only during loading.
  useEffect(() => {
    if (!ready) return;

    if (mode === "loading") {
      stop();
    } else {
      start();
    }

    return () => start();
  }, [mode, ready, start, stop]);

  // Prevent an endless loading screen.
  useEffect(() => {
    if (mode !== "loading") return;

    const timeout = window.setTimeout(skipExperience, 15000);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [mode]);

  useEffect(() => {
    if (mode === "loading") return;

    const frame = requestAnimationFrame(refresh);

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [mode, refresh]);

  function leaveTour() {
    skipExperience();
    requestAnimationFrame(() => {
      refresh();
      scrollTo("#welcome", { offset: -72, duration: 0, disableLerp: true });
    });
  }

  const showCanvas = ready && !reducedMotion && mode !== "static";

  const experience = (
    <section
      ref={sectionRef}
      id="hotel-experience"
      className="
        relative
        isolate
        h-[100svh]
        w-full
        overflow-hidden
        bg-[#121310]
      "
    >
      {/* Static poster underneath canvas */}
      <Image
        src={ORBIT_CONFIG.poster}
        alt="LOTUS luxury hotel exterior"
        fill
        preload
        unoptimized
        sizes="100vw"
        className="object-cover"
      />

      {showCanvas && (
        <WalkthroughCanvas
          key={mobile ? "mobile" : "desktop"}
          sectionRef={sectionRef}
          enabled={mode === "interactive"}
          mobile={mobile}
          onReady={activateExperience}
          onError={handleError}
        />
      )}

      {mode === "static" && (
        <>
          <div
            className="
              absolute inset-0
              bg-gradient-to-t
              from-black/80
              via-black/10
              to-black/30
            "
          />

          <HeroSection visible showScrollIndicator />
        </>
      )}

      {mode === "loading" && (
        <AnimationLoader progress={loadingProgress} onSkip={leaveTour} />
      )}

      {mode === "interactive" && (
        <button type="button" onClick={leaveTour} className="skip-tour">
          Skip Experience
        </button>
      )}
    </section>
  );

  return <div data-pin-spacer="">{experience}</div>;
}
