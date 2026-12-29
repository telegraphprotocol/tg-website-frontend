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
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.telegraphprotocol.com" }],
        destination: "https://telegraphprotocol.com/:path*",
        permanent: true,
      },
      {
        source: "/marketplace",
        destination: "/",
        permanent: true,
      },
      {
        source: "/specialist-advantage\\:",
        destination: "/specialist-advantage",
        permanent: true,
      },
      {
        source: "/specialist-advantage%3A",
        destination: "/specialist-advantage",
        permanent: true,
      },
      // Keep the previous combined whitepaper PDF URL working
      {
        source: "/Telegraph Whitepaper & Specification V2.0.pdf",
        destination: "/Telegraph Whitepaper & Specification V2.2.pdf",
        permanent: true,
      },
    ]
  },
  // The specialist-advantage routes read these files at runtime through a computed path
  outputFileTracingIncludes: {
    "/specialist-advantage/**": ["./src/content/specialist-advantage/**"],
  },
};

export default nextConfig;
