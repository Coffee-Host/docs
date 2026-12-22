import { createMDX } from 'fumadocs-mdx/next';
import { movedPages } from './lib/redirects.mjs';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/',
        destination: '/docs',
        permanent: true,
      },
      ...movedPages,
    ];
  },
};

export default withMDX(config);
