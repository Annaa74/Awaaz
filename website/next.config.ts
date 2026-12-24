import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // GitHub Pages project sites are served below /<repository-name>.
  basePath: '/Awaaz',
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
