import type { NextConfig } from 'next';

// On GitHub Pages the site lives under /showcase. Locally it lives at the root.
const base = process.env.SHOWCASE_BASE ?? '';

const nextConfig: NextConfig = {
  output: 'export', // plain files in out/: no server needed
  trailingSlash: true, // /projects/beat-grid/index.html, which every static host understands
  basePath: base,
  env: { NEXT_PUBLIC_BASE: base },
  // Two root layouts (English at the old addresses, app/[lang] for the translations) need a 404 page of their own.
  experimental: { globalNotFound: true },
  images: {
    // Pictures are made in four widths before the build (tools/pictures.mjs); the loader picks among them.
    loader: 'custom',
    loaderFile: './lib/shot-loader.ts',
    deviceSizes: [480, 960, 1280],
    imageSizes: [240],
  },
};

export default nextConfig;
