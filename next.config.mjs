/** @type {import('next').NextConfig} */
const nextConfig = {
  // TODO Phase 1: remove after type/lint debt cleared
  eslint: {
    ignoreDuringBuilds: true,
  },
  // TODO Phase 1: remove after type/lint debt cleared
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  experimental: {
    webpackBuildWorker: true,
    parallelServerBuildTraces: true,
    parallelServerCompiles: true,
  },
};

export default nextConfig;
