import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /mn was a duplicate of the home page on the original site
  async redirects() {
    return [{ source: "/mn", destination: "/", permanent: true }];
  },
};

export default nextConfig;
