/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['@upstash/redis'],
  },
  images: {
    domains: [],
  },
}

module.exports = nextConfig

