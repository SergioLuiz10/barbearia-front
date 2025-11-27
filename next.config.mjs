/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    // Disable the dev Route Info overlay (the floating "N" button)
    routeInfo: false,
  },
}

export default nextConfig
