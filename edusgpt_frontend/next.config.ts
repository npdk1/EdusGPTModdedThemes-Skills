import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  devIndicators: false,
  turbopack: { root: path.dirname(fileURLToPath(import.meta.url)) },
  experimental: { optimizePackageImports: ["lucide-react"] },
};
export default config;
