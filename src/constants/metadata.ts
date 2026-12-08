import { Metadata } from "next";

const hostUrl =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://gvfsashgawt.zip";

export const SHARED_METADATA = {
  title: "F*ck it! Nothing...",
  description: "Digiart enjoyer, glitch enthusiast",
  metadataBase: new URL(hostUrl),
  openGraph: {
    title: "GVFSASHGWAT's PAGE",
    description: "Digiart enjoyer, glitch enthusiast",
  },
} satisfies Metadata;
