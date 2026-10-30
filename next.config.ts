import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a second server (e.g. a preview) build into its own folder without breaking `npm run dev`
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // /mn was a duplicate of the home page on the original site
  async redirects() {
    return [{ source: "/mn", destination: "/", permanent: true }];
  },
};

export default nextConfig;
