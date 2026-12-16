
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
} from "react";

import type {
  ImageSequenceConfig,
} from "@/types/animation";
import { FrameCache } from "@/lib/frameCache";

interface FrameRequest {
  index: number;
  resolve: (
    image: HTMLImageElement | null
  ) => void;
}

export function useImageSequence(
  config: ImageSequenceConfig
) {
  const {
    folder,
    frameCount,
    extension,
    padding,
    cacheSize,
    preloadRadius,
    maxConcurrentRequests,
  } = config;

  const engine = useMemo(
    () => ({
      cache: new FrameCache(cacheSize),
      frameCount,
      getFramePath(index: number) {
        const filename = String(index + 1).padStart(padding, "0");
        return `${folder}/${filename}.${extension}`;
      },

      pending: new Map<
        number,
        Promise<HTMLImageElement | null>
      >(),

      queue: [] as FrameRequest[],

      activeRequests: 0,

      disposed: false,
    }),
    [folder, extension, padding, frameCount, cacheSize]
  );

  const getFrame = useCallback(
    (index: number) => engine.cache.get(index) ?? null,
    [engine]
  );

  const processQueue = useCallback(
    function process() {
      if (engine.disposed) return;

      while (
        engine.activeRequests <
          maxConcurrentRequests &&
        engine.queue.length > 0
      ) {
        const request = engine.queue.shift();

        if (!request) break;

        engine.activeRequests++;

        const image = new Image();

        image.decoding = "async";

        const finish = (
          result: HTMLImageElement | null
        ) => {
          engine.activeRequests--;

          engine.pending.delete(
            request.index
          );

          if (engine.disposed) {
            request.resolve(null);
            return;
          }

          if (result) {
            engine.cache.set(request.index, result);
          }

          request.resolve(result);

          process();
        };

        image.onload = () => finish(image);

        image.onerror = () => finish(null);

        image.src = engine.getFramePath(
          request.index
        );
      }
    },
    [
      engine,
      maxConcurrentRequests,
    ]
  );

  const loadFrame = useCallback(
    (
      index: number,
      priority = false
    ): Promise<HTMLImageElement | null> => {
      if (
        index < 0 ||
        index >= engine.frameCount ||
        engine.disposed
      ) {
        return Promise.resolve(null);
      }

      const cached = getFrame(index);

      if (cached) {
        return Promise.resolve(cached);
      }

      const pending =
        engine.pending.get(index);

      if (pending) {
        if (priority) {
          const position =
            engine.queue.findIndex(
              (request) =>
                request.index === index
            );

          if (position >= 0) {
            const [request] =
              engine.queue.splice(
                position,
                1
              );

            engine.queue.unshift(request);
          }
        }

        return pending;
      }

      let resolver!: (
        image: HTMLImageElement | null
      ) => void;

      const promise =
        new Promise<HTMLImageElement | null>(
          (resolve) => {
            resolver = resolve;
          }
        );

      engine.pending.set(index, promise);

      const request = {
        index,
        resolve: resolver,
      };

      if (priority) {
        engine.queue.unshift(request);
      } else {
        engine.queue.push(request);
      }

      processQueue();

      return promise;
    },
    [
      engine,
      getFrame,
      processQueue,
    ]
  );

  const getNearestFrame = useCallback(
    (index: number) => engine.cache.getNearest(index) ?? null,
    [engine]
  );

  const preloadAround = useCallback(
    (index: number, direction = 1) => {
      // Remove queued frames that are no
      // longer close to the current position.
      engine.queue = engine.queue.filter(
        (request) => {
          const keep =
            Math.abs(
              request.index - index
            ) <= preloadRadius * 2;

          if (!keep) {
            engine.pending.delete(
              request.index
            );

            request.resolve(null);
          }

          return keep;
        }
      );

      for (
        let offset = 1;
        offset <= preloadRadius;
        offset++
      ) {
        void loadFrame(
          index + offset * direction
        );

        void loadFrame(
          index - offset * direction
        );
      }
    },
    [engine, loadFrame, preloadRadius]
  );

  useEffect(() => {
    engine.disposed = false;

    return () => {
      engine.disposed = true;

      for (const request of engine.queue) {
        request.resolve(null);
      }

      engine.queue = [];
      engine.cache.clear();
      engine.pending.clear();
    };
  }, [engine]);

  return {
    getFramePath: engine.getFramePath,
    getFrame,
    loadFrame,
    getNearestFrame,
    preloadAround,
  };
}
