import path from "node:path";
import type { NextConfig } from "next";

// GitHub Pages serves project sites from /<repo>, so the base path is supplied
// at build time. Local development and root-domain deployments leave it empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
  reactStrictMode: true,
  turbopack: { root: path.resolve(process.cwd()) },
};

export default nextConfig;
