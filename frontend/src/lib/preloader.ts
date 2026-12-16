import { loadImage } from "@/lib/imageSequence";

interface PreloadOptions {
  concurrency?: number;

  onProgress?: (
    completed: number,
    total: number
  ) => void;
}

export async function preloadImages(
  sources: string[],
  options: PreloadOptions = {}
) {
  const {
    concurrency = 4,
    onProgress,
  } = options;

  let nextIndex = 0;
  let completed = 0;

  const results = new Map<
    string,
    HTMLImageElement
  >();

  async function worker() {
    while (nextIndex < sources.length) {
      const index = nextIndex++;
      const source = sources[index];

      try {
        const image = await loadImage(source);
        results.set(source, image);
      } catch {
        // Optional assets should not block the page.
      } finally {
        completed++;

        onProgress?.(
          completed,
          sources.length
        );
      }
    }
  }

  await Promise.all(
    Array.from(
      {
        length: Math.min(
          Math.max(1, concurrency),
          sources.length
        ),
      },
      () => worker()
    )
  );

  return results;
}