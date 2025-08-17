/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      { source: "/api/:path*", destination: "http://localhost:8000/api/:path*" },
      { source: "/auth/:path*", destination: "http://localhost:8000/auth/:path*" },
      { source: "/students/:path*", destination: "http://localhost:8000/students/:path*" },
      { source: "/payments/:path*", destination: "http://localhost:8000/payments/:path*" },
      { source: "/sync/:path*", destination: "http://localhost:8000/sync/:path*" },
      { source: "/vendors/:path*", destination: "http://localhost:8000/vendors/:path*" },
      { source: "/parents/:path*", destination: "http://localhost:8000/parents/:path*" },
    ]
  },
}

export default nextConfig
