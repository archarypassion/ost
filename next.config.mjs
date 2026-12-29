import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: __dirname,
  async redirects() {
    return [
      { source: '/directory', destination: '/', permanent: true },
      { source: '/directory/alternatives', destination: '/alternatives', permanent: true },
      { source: '/directory/sector/:slug', destination: '/sectors/:slug', permanent: true },
      { source: '/directory/:slug', destination: '/tools/:slug', permanent: true },
    ];
  },
};

export default nextConfig;
