
"use client";

import {
  useLayoutEffect,
  useRef,
  type RefObject,
} from "react";

import { ScrollTrigger } from "@/lib/gsap";

import {
  useSmoothScroll,
} from "@/providers/SmoothScrollProvider";

interface Options {
  sectionRef: RefObject<HTMLElement | null>;

  enabled: boolean;

  scrollDistance: number;

  onProgress: (progress: number) => void;
}

export function useScrollAnimation({
  sectionRef,
  enabled,
  scrollDistance,
  onProgress,
}: Options) {
  const { ready, scroller } =
    useSmoothScroll();

  const callbackRef = useRef(onProgress);

  useLayoutEffect(() => {
    callbackRef.current = onProgress;
  }, [onProgress]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const spacer = section?.parentElement;

    if (!enabled || !ready || !section || !spacer?.hasAttribute("data-pin-spacer")) {
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: section,

      scroller: scroller ?? window,

      start: "top top",

      end: () =>
        `+=${window.innerHeight * scrollDistance}`,

      pin: true,

      // Keep the section under its React-owned parent during pinning.
      pinSpacer: spacer,
      pinSpacing: true,

      anticipatePin: 1,

      invalidateOnRefresh: true,

      onUpdate(self) {
        callbackRef.current(
          self.progress
        );
      },

      onRefresh(self) {
        callbackRef.current(
          self.progress
        );
      },
    });

    const frame = requestAnimationFrame(
      () => ScrollTrigger.refresh()
    );

    return () => {
      cancelAnimationFrame(frame);

      trigger.kill(true);
    };
  }, [
    enabled,
    ready,
    scroller,
    sectionRef,
    scrollDistance,
  ]);
}
