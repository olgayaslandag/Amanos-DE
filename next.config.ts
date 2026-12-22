import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    // Required by `output: 'export'`: static hosting has no image optimizer.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // `next dev` and `next build` otherwise share .next and corrupt each other
  // when both run. Dev gets its own dir so a running dev server can never
  // break `npm run build`. (Build must keep .next: `output: 'export'` writes
  // the static site to distDir... which is why only dev is moved.)
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  // Static site → `npm run build` writes ./out. Do not switch to 'standalone'.
  output: 'export',
  // Folder-per-route (…/tornado/index.html) so any plain static host resolves
  // the clean URLs without rewrite rules.
  trailingSlash: true,
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
