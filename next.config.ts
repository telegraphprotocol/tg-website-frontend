import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // The specialist-advantage routes read these files at runtime through a computed path
  outputFileTracingIncludes: {
    "/specialist-advantage/**": ["./src/content/specialist-advantage/**"],
  },
};

export default nextConfig;
