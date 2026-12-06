import { useCallback, useEffect, useRef, useState } from "react";
import { preload } from "react-dom";

import { APPLE_TREE } from "@/constants/backgrounds";
import { asset, assetUrl } from "@/lib/asset";
import { fetchBlob } from "@/lib/blob";
import { DatamoshedImage } from "@/lib/datamosh";
import { isAbortError } from "@/lib/error";

export const useBackgroundDatamosh = () => {
  preload(asset(APPLE_TREE.COLOR.url), {
    as: "fetch",
    crossOrigin: "anonymous",
  });

  const datamoshedImage = useRef(new DatamoshedImage());
  const [loaded, setLoaded] = useState(false);

  const datamoshBackground = useCallback(() => {
    void datamoshedImage.current.renderDecodedFrame((url) => {
      document.body.style.background = `url("${url}")`;
    });
  }, []);

  useEffect(() => {
    const safeDatamoshedImage = datamoshedImage.current;

    let cancelled = false;
    const abortController = new AbortController();

    const loadImageAsset = async () => {
      const imgUrl = assetUrl(APPLE_TREE.COLOR.url);

      const imgBlob = await fetchBlob(imgUrl, {
        signal: abortController.signal,
      });

      await datamoshedImage.current.loadFromBlob(imgBlob);
    };

    void loadImageAsset()
      .then(() => {
        if (cancelled) return;
        datamoshedImage.current.setDatamoshRange(...APPLE_TREE.COLOR.range);
        datamoshBackground();
        setLoaded(true);
      })
      .catch((error) => {
        if (!isAbortError(error)) {
          console.error("Unexpected error on loading asset:", error);
        }
      });

    return () => {
      cancelled = true;
      abortController.abort();
      safeDatamoshedImage.dispose();
    };
  }, [datamoshBackground]);

  return {
    datamoshBackground,
    imageLoaded: loaded,
  };
};
