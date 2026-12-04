import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Static export: the prototype has no backend; all demo state lives in the browser.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  transpilePackages: ["@ysb/shared"],
  turbopack: { root: path.join(__dirname, "../..") },
  outputFileTracingRoot: path.join(__dirname, "../.."),
};
export default nextConfig;
