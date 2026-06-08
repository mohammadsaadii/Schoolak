import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Avoid Windows/OneDrive file locks on the default .next folder.
  distDir: "build",
  reactCompiler: true,
};

export default nextConfig;
