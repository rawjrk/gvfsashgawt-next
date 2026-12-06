"use client";

import { useEffect } from "react";

import { NotFoundPageContent } from "@/features/not-found";
import { useBackgroundDatamosh } from "@/hooks/use_background_datamosh";

export default function NotFound() {
  const { datamoshBackground, imageLoaded } = useBackgroundDatamosh();

  useEffect(() => {
    if (!imageLoaded) return;

    window.addEventListener("click", datamoshBackground);
    window.addEventListener("keypress", datamoshBackground);

    return () => {
      window.removeEventListener("click", datamoshBackground);
      window.removeEventListener("keypress", datamoshBackground);
    };
  }, [datamoshBackground, imageLoaded]);

  return <NotFoundPageContent />;
}
