import type { NextConfig } from "next";
import { APP_API } from "./src/lib/app-api";

const nextConfig: NextConfig = {
  async rewrites() {
    // Internal rewrite preserves methods, request bodies, query strings and cookies.
    return [{ source: `${APP_API}/:path*`, destination: "/api/:path*" }];
  },
  async redirects() {
    return [{
      source: "/projects/residence-70-2",
      destination: "/projects/seventy-residence",
      permanent: true,
    }];
  },
  images: {
    qualities: [75, 90],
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
