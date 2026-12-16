"use client";

import {
  useEffect,
  useRef,
} from "react";

import { ORBIT_CONFIG } from "@/constants/animation";

import SkipIntro from "./SkipIntro";

interface OrbitIntroProps {
  playing: boolean;

  visible: boolean;

  onReady: () => void;

  onComplete: () => void;

  onError: () => void;
}

export default function OrbitIntro({
  playing,
  visible,
  onReady,
  onComplete,
  onError,
}: OrbitIntroProps) {
  const videoRef =
    useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video || !playing) return;

    let disposed = false;

    video.muted = true;

    video.play().catch(() => {
      if (!disposed) {
        onError();
      }
    });

    const timeout = window.setTimeout(
      onError,
      ORBIT_CONFIG.playbackTimeout
    );

    return () => {
      disposed = true;

      window.clearTimeout(timeout);

      video.pause();
    };
  }, [playing, onError]);

  return (
    <div
      aria-hidden={!visible}
      className="absolute inset-0 z-30 transition-opacity duration-500"
      style={{
        opacity: visible ? 1 : 0,

        pointerEvents: visible
          ? "auto"
          : "none",

        visibility: visible
          ? "visible"
          : "hidden",
      }}
    >
      <video
        ref={videoRef}
        src={ORBIT_CONFIG.src}
        poster={ORBIT_CONFIG.poster}
        preload="auto"
        muted
        playsInline
        disablePictureInPicture
        onCanPlay={onReady}
        onEnded={onComplete}
        onError={onError}
        className="cinematic-media"
        aria-hidden="true"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/15 to-transparent" />

      {playing && (
        <SkipIntro
          onClick={onComplete}
        />
      )}
    </div>
  );
}
