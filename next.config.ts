import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'minglo-media-bucket.storage.yandexcloud.net',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

export default nextConfig
