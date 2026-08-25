/** @type {import('next').NextConfig} */
const nextConfig = {
  // `eslint` is no longer a next.config key in Next 16 — `next build` does not
  // run ESLint at all, so the old ignoreDuringBuilds escape hatch is obsolete.
  // TODO Phase 1: remove after type/lint debt cleared
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Next 16 only serves qualities declared here.
    qualities: [70, 75, 80],
    // Treatment photographs carry a ?v= content stamp so that replacing a file
    // never leaves a stale picture cached. Next 16 rejects a query string on a
    // local image unless the path is declared here; omitting `search` permits
    // any query, and `/**` keeps every other local image working as before.
    localPatterns: [{ pathname: "/**" }],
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
