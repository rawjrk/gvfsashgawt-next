"use client";

import { useEffect } from "react";

import { HomePageContent } from "@/features/home";
import { useBackgroundDatamosh } from "@/hooks/use_background_datamosh";

const ANIMATION_INTERVAL_MS = 90;

export default function Home() {
  const { datamoshBackground, imageLoaded } = useBackgroundDatamosh();

  useEffect(() => {
    if (!imageLoaded) return;

    const interval = setInterval(datamoshBackground, ANIMATION_INTERVAL_MS);

    return () => {
      clearInterval(interval);
    };
  }, [datamoshBackground, imageLoaded]);

  return <HomePageContent />;
}
