"use client";

import { useEffect } from "react";

import { HomePageContent } from "@/features/home";
import { useBackgroundDatamosh } from "@/hooks/use_background_datamosh";

const ANIMATION_INTERVAL_MS = 90;

export default function Home() {
  const { datamoshBackground, imageLoaded } = useBackgroundDatamosh();

  useEffect(() => {
    if (!imageLoaded) return;

    let frameId = 0;
    let lastMoshAt = performance.now();

    const tick = (now: number) => {
      const elapsed = now - lastMoshAt;
      if (elapsed >= ANIMATION_INTERVAL_MS) {
        lastMoshAt = now - (elapsed % ANIMATION_INTERVAL_MS);
        datamoshBackground();
      }
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [datamoshBackground, imageLoaded]);

  return <HomePageContent />;
}
