import type { NextConfig } from "next";

const API_URL = new URL(process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000");

const IS_API_ON_THIS_COMPUTER = ["localhost", "127.0.0.1"].includes(API_URL.hostname);

const PROTECTIVE_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [new URL("/**", API_URL)],
    dangerouslyAllowLocalIP: IS_API_ON_THIS_COMPUTER,
  },
  async headers() {
    return [{ source: "/:path*", headers: PROTECTIVE_HEADERS }];
  },
};

export default nextConfig;
