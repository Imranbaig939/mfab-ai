import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24,
  },
  experimental: {
    optimizePackageImports: ["aos", "react-slick", "gsap"],
  },
  async redirects() {
    return [
      {
        source: "/single-portfolio",
        destination: "/work/dashboard",
        permanent: false,
      },
      {
        source: "/portfolio-1",
        destination: "/work",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
