import type { NextConfig } from "next";

// GitHub Pages serves a project repo at /<repo-name>. The deploy workflow
// passes that prefix in NEXT_PUBLIC_BASE_PATH; locally it is empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
