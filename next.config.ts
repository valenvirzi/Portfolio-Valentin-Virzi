import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // Unmatched URLs (e.g. /fr) never reach the [lang] layout, so they need a standalone 404.
    globalNotFound: true,
  },
  async headers() {
    // Files here are immutable by convention: rename a file when its content changes.
    return [
      {
        source: "/projects/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    // English is the default locale; "/" always resolves to "/en".
    return [{ source: "/", destination: "/en", permanent: false }];
  },
};

export default nextConfig;
