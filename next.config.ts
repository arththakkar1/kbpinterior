import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: "/projects/residence-70-2",
      destination: "/projects/seventy-residence",
      permanent: true,
    }];
  },
  images: {
    remotePatterns: [
      new URL("/api/files/media/**", process.env.NEXT_PUBLIC_API_URL || "https://insightful-yellow-sandpiper-52.hostingersite.com"),
    ],
  },
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  experimental: {
    agentFeedback: true,
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
