import { asset } from "@/lib/asset";

export function SmonksVideo({ className }: { className?: string }) {
  return (
    <video
      className={className}
      width="200"
      height="232"
      poster={asset("/smonks-poster.webp")}
      autoPlay
      loop
      muted
      playsInline
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden
    >
      <source src={asset("/smonks.webm")} type="video/webm" />
      <source src={asset("/smonks.mp4")} type="video/mp4" />
    </video>
  );
}
