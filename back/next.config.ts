import { withPayload } from '@payloadcms/next/withPayload';
import { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // {
      // 	protocol: 'https',
      // 	hostname: 'domain.friendlee.ru',
      // 	port: '',
      // 	pathname: '/back/api/media/file/*',
      // },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '/back/api/media/file/*',
      },
    ],
  },
};

export default withPayload(nextConfig);
