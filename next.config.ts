import type { NextConfig } from "next";

import { devHosts } from "./config/dev-hosts";

const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  allowedDevOrigins: devHosts,
  output: "export",
  basePath,
  images: {
    unoptimized: true,
  },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
