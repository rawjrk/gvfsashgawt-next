import { useCallback, useEffect, useRef, useState } from "react";

import { APPLE_TREE } from "@/constants/backgrounds";
import { assetUrl } from "@/lib/asset";
import { fetchBlob } from "@/lib/blob";
import { DatamoshedImage } from "@/lib/datamosh";

export const useBackgroundDatamosh = () => {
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

    const loadImageAsset = async () => {
      const appleTreeImageUrl = assetUrl(APPLE_TREE.COLOR.url);
      const imgBlob = await fetchBlob(appleTreeImageUrl);
      await datamoshedImage.current.loadFromBlob(imgBlob);
    };

    loadImageAsset().then(() => {
      if (cancelled) return;
      datamoshedImage.current.setDatamoshRange(...APPLE_TREE.COLOR.range);
      datamoshBackground();
      setLoaded(true);
    });

    return () => {
      cancelled = true;
      safeDatamoshedImage.dispose();
    };
  }, [datamoshBackground]);

  return {
    datamoshBackground,
    imageLoaded: loaded,
  };
};
