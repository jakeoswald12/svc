import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets two local dev servers run side by side (e.g. one per concept on its own port).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
