import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/ncwu-major-guide-next",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
