import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site closed in December 2026. A Cloudflare Worker answers prime.howlrs.net with 410 Gone;
  // this sends the Vercel addresses, which bypass that Worker, to the same notice.
  // To reopen the site, remove both.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<deployment>.*)\\.vercel\\.app" }],
        destination: "https://prime.howlrs.net/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
