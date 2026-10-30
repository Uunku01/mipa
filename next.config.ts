import type { NextConfig } from "next";
import oldUrls from "./src/content/redirects.json";

const nextConfig: NextConfig = {
  // Lets a second server (e.g. a preview) build into its own folder without breaking `npm run dev`
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Pages of the original site that no longer exist here: /mn (a copy of the home page) and the old
  // English pages, which now go to the Mongolian page they translated (EN translates it in place)
  async redirects() {
    return Object.entries(oldUrls as Record<string, string>).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
