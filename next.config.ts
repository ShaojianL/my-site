import type { NextConfig } from "next";

// GitHub Pages serves this project repository under /my-site.
const basePath = process.env.NODE_ENV === "production" ? "/my-site" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
