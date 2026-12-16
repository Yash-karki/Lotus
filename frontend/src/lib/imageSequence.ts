import type {
  ImageSequenceConfig,
} from "@/types/animation";

import { clamp } from "@/lib/utils";

export function getFramePath(
  index: number,
  config: ImageSequenceConfig
): string {
  const safeIndex = clamp(
    Math.round(index),
    0,
    config.frameCount - 1
  );

  const frameNumber = String(
    safeIndex + 1
  ).padStart(config.padding, "0");

  return `${config.folder}/${frameNumber}.${config.extension}`;
}

export function progressToFrame(
  progress: number,
  frameCount: number
): number {
  return Math.round(
    clamp(progress, 0, 1) *
      Math.max(0, frameCount - 1)
  );
}

export function loadImage(
  src: string
): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.decoding = "async";

    image.onload = async () => {
      try {
        await image.decode();
      } catch {
        // The loaded image may still be drawable.
      }

      resolve(image);
    };

    image.onerror = () => {
      reject(
        new Error(`Unable to load image: ${src}`)
      );
    };

    image.src = src;
  });
}