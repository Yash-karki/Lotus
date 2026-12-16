"use client";

import { useEffect, useState } from "react";
import { preloadImages } from "@/lib/preloader";

export default function usePreloadImages(
  sources: readonly string[]
) {
  const key = JSON.stringify(sources);

  const [result, setResult] = useState({
    key: "",
    progress: 0,
    ready: false,
  });

  useEffect(() => {
    let active = true;

    const images: string[] = JSON.parse(key);

    preloadImages(images, {
      concurrency: 4,

      onProgress(completed, total) {
        if (!active) return;

        setResult({
          key,
          progress: Math.round(
            (completed / total) * 100
          ),
          ready: false,
        });
      },
    }).then(() => {
      if (!active) return;

      setResult({
        key,
        progress: 100,
        ready: true,
      });
    });

    return () => {
      active = false;
    };
  }, [key]);

  return {
    progress:
      result.key === key ? result.progress : 0,

    ready:
      sources.length === 0 ||
      (result.key === key && result.ready),
  };
}