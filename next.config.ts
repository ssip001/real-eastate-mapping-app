import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Remove deprecated options and fix experimental config
  experimental: {
    // Remove turbo option as it's not valid in Next.js 15
  },
  // Remove swcMinify as it's deprecated in Next.js 15
  // Add proper image optimization
  images: {
    domains: [],
    unoptimized: false,
  },
};

export default nextConfig;
