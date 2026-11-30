import type { NextConfig } from "next";

const retiredJackpotTwinsPosters = [
  "poster-5x8-web.jpg",
  "poster-portrait.jpg",
  "poster-web-1200x630.jpg",
  "poster-web-1800x1200.jpg",
  "poster-web-1800x750.jpg",
  "poster-web-800x800.jpg",
];

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: process.cwd(),
  turbopack: {
    root: process.cwd(),
  },
  images: {
    // WebP avoids the higher cold-encoding cost of AVIF for gallery photos.
    formats: ["image/webp"]
  },
  async headers() {
    return [{ source: "/images/hero/:asset*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
  async redirects() {
    return [{source:"/show/jackpot-twins",destination:"/jackpot-twins",permanent:true}, ...retiredJackpotTwinsPosters.map((filename) => ({
      source: `/images/jackpot-twins/${filename}`,
      destination: "/images/jackpot-twins/title-card.png",
      permanent: true,
    }))];
  },
};

export default nextConfig;
