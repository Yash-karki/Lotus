"use client";

import {
  useEffect,
  type RefObject,
} from "react";

import { resizeCanvas } from "@/lib/canvas";

export default function useCanvasResize(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  containerRef: RefObject<HTMLElement | null>,
  onResize: () => void,
  maxPixelRatio = 1.5
) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;

    if (!canvas || !container) return;

    function handleResize() {
      if (!canvas || !container) return;

      resizeCanvas(
        canvas,
        container.clientWidth,
        container.clientHeight,
        maxPixelRatio
      );

      onResize();
    }

    const observer = new ResizeObserver(
      handleResize
    );

    observer.observe(container);

    handleResize();

    return () => {
      observer.disconnect();
    };
  }, [
    canvasRef,
    containerRef,
    onResize,
    maxPixelRatio,
  ]);
}