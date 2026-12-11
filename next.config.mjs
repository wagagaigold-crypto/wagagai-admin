// The browser calls /backend-api/... on this site and Vercel forwards it to
// the backend, so users never need to reach onrender.com directly (some
// mobile networks and blockers refuse it).
const backendApiUrl = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://wagagai-backend.onrender.com/api/v1"
).replace(/\/+$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/backend-api/:path*",
        destination: `${backendApiUrl}/:path*`,
      },
    ];
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  reactStrictMode: false,
  images: {
    loader: "default",
    domains: ["uniq.app.demo4work.com"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
    unoptimized: true,
  },
};

export default nextConfig;
