
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  type ReactNode,
} from "react";

import { usePathname } from "next/navigation";

import type LocomotiveScroll from "locomotive-scroll";

import { ScrollTrigger } from "@/lib/gsap";

interface SmoothScrollContextValue {
  ready: boolean;

  scroller: HTMLElement | undefined;

  scrollTo: (
    target: number | string | HTMLElement,
    options?: {
      offset?: number;
      duration?: number;
      disableLerp?: boolean;
    }
  ) => void;

  start: () => void;
  stop: () => void;
  refresh: () => void;
}

const SmoothScrollContext =
  createContext<SmoothScrollContextValue | null>(
    null
  );

interface Props {
  children: ReactNode;
  navbar?: ReactNode;
  floatingButton?: ReactNode;
}

export default function SmoothScrollProvider({
  children,
  navbar,
  floatingButton,
}: Props) {
  const containerRef =
    useRef<HTMLDivElement>(null);

  const locomotiveRef =
    useRef<LocomotiveScroll | null>(null);

  const scrollPosition = useRef(0);

  const [ready, setReady] = useState(false);

  const [scroller, setScroller] =
    useState<HTMLElement>();

  const pathname = usePathname();

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    let disposed = false;

    let instance: LocomotiveScroll | null = null;

    let observer: ResizeObserver | null = null;

    let refreshHandler: (() => void) | null = null;

    let refreshFrame = 0;

    async function initialize() {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const desktop = window.matchMedia(
        "(min-width: 1024px) and (pointer: fine)"
      ).matches;

      // Native scrolling for mobile and
      // users who prefer reduced motion.
      if (!desktop || reducedMotion) {
        if (!disposed) {
          setReady(true);
        }

        return;
      }

      try {
        const { default: Locomotive } =
          await import("locomotive-scroll");

        if (disposed || !container) return;

        instance = new Locomotive({
          el: container,
          smooth: true,
          lerp: 0.1,
          multiplier: 1,

          smartphone: {
            smooth: false,
          },

          tablet: {
            breakpoint: 1024,
            smooth: false,
          },
        });

        locomotiveRef.current = instance;

        instance.on(
          "scroll",
          (event: { scroll: { y: number } }) => {
            scrollPosition.current =
              event.scroll.y;

            ScrollTrigger.update();
          }
        );

        ScrollTrigger.scrollerProxy(container, {
          scrollTop(value?: number) {
            if (typeof value === "number") {
              instance?.scrollTo(value, {
                duration: 0,
                disableLerp: true,
              });

              scrollPosition.current = value;
            }

            return scrollPosition.current;
          },

          getBoundingClientRect() {
            return {
              top: 0,
              left: 0,
              width: window.innerWidth,
              height: window.innerHeight,
            };
          },

          pinType: "transform",
        });

        refreshHandler = () => {
          instance?.update();
        };

        ScrollTrigger.addEventListener(
          "refresh",
          refreshHandler
        );

        observer = new ResizeObserver(() => {
          cancelAnimationFrame(refreshFrame);

          refreshFrame = requestAnimationFrame(
            () => instance?.update()
          );
        });

        observer.observe(container);

        setScroller(container);
        setReady(true);

      } catch (error) {
        console.error(
          "Smooth scroll initialization failed:",
          error
        );

        instance?.destroy();
        instance = null;

        locomotiveRef.current = null;

        if (!disposed) {
          setScroller(undefined);
          setReady(true);
        }
      }
    }

    initialize();

    return () => {
      disposed = true;

      observer?.disconnect();

      cancelAnimationFrame(refreshFrame);

      if (refreshHandler) {
        ScrollTrigger.removeEventListener(
          "refresh",
          refreshHandler
        );
      }

      if (instance) {
        instance.destroy();

        ScrollTrigger.scrollerProxy(container);
      }

      locomotiveRef.current = null;

      document.documentElement.style.overflow = "";
    };
  }, []);

  const scrollTo = useCallback<
    SmoothScrollContextValue["scrollTo"]
  >((target, options = {}) => {
    if (locomotiveRef.current) {
      locomotiveRef.current.scrollTo(target, {
        offset: options.offset ?? 0,
        duration: options.duration ?? 800,
        disableLerp:
          options.disableLerp ?? false,
      });

      return;
    }

    let top = 0;

    if (typeof target === "number") {
      top = target;
    } else {
      const element =
        typeof target === "string"
          ? document.querySelector(target)
          : target;

      if (!element) return;

      top =
        element.getBoundingClientRect().top +
        window.scrollY;
    }

    window.scrollTo({
      top: top + (options.offset ?? 0),
      behavior:
        options.duration === 0
          ? "instant"
          : "smooth",
    });
  }, []);

  const start = useCallback(() => {
    locomotiveRef.current?.start();

    document.documentElement.style.overflow = "";
  }, []);

  const stop = useCallback(() => {
    locomotiveRef.current?.stop();

    document.documentElement.style.overflow =
      "hidden";
  }, []);

  const refresh = useCallback(() => {
    locomotiveRef.current?.update();

    ScrollTrigger.refresh();
  }, []);

  useEffect(() => {
    if (!ready) return;

    scrollTo(0, {
      duration: 0,
      disableLerp: true,
    });

    const frame = requestAnimationFrame(refresh);

    return () => cancelAnimationFrame(frame);
  }, [pathname, ready, scrollTo, refresh]);

  return (
    <SmoothScrollContext.Provider
      value={{
        ready,
        scroller,
        scrollTo,
        start,
        stop,
        refresh,
      }}
    >
      {navbar}

      <div
        ref={containerRef}
        data-scroll-container
      >
        {children}
      </div>

      {floatingButton}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  const context = useContext(
    SmoothScrollContext
  );

  if (!context) {
    throw new Error(
      "useSmoothScroll must be used inside SmoothScrollProvider."
    );
  }

  return context;
}
