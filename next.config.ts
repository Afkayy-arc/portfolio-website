import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The TicketRush demo is built and hosted by its own repo, and served here under this domain.
  rewrites: async () => [
    { source: "/ticketrush", destination: "https://afkayy-arc.github.io/ticketrush/" },
    { source: "/ticketrush/:path*", destination: "https://afkayy-arc.github.io/ticketrush/:path*" },
  ],
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
      ],
    },
  ],
};

export default nextConfig;
