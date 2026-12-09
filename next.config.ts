import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Keep the benchmark evidence (page and JSON) out of search indexes until the release is coordinated
  async headers() {
    return [
      {
        source: "/specialist-advantage/benchmark-evidence/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ]
  },
  // The specialist-advantage routes read these files at runtime through a computed path
  outputFileTracingIncludes: {
    "/specialist-advantage/**": ["./src/content/specialist-advantage/**"],
  },
};

export default nextConfig;
