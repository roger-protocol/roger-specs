import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  images: { unoptimized: true },
  turbopack: {root: import.meta.dirname + "/../.."},
  reactStrictMode: true,
};

export default withMDX(config);
