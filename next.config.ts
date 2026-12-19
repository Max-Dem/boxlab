import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const root = path.dirname(fileURLToPath(import.meta.url));
const isPages = process.env.BUILD_TARGET === "pages";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  turbopack: {
    root,
  },
  ...(isPages
    ? {
        output: "export" as const,
        basePath: "/boxlab",
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
