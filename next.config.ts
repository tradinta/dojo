import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.opendojo.ai',
      },
    ],
  },
};

export default nextConfig;
