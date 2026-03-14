/** @type {import('next').NextConfig} */
const nextConfig = {
  // Performance: transpile shared packages
  transpilePackages: ["@pharmabag/utils"],
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    formats: ["image/avif", "image/webp"],
  },
  // Performance: remove console in prod
  compiler: { removeConsole: process.env.NODE_ENV === "production" },
  // Security headers
  async headers() {
    return [{
      source: "/(.*)",
      headers: [
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    }];
  },
};
module.exports = nextConfig;
