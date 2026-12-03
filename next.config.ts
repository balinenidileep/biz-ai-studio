import type { NextConfig } from 'next';

const repoName = 'biz-ai-studio';
const isGitHubPages = process.env.GITHUB_ACTIONS === 'true';
const basePath = isGitHubPages ? `/${repoName}` : '';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  assetPrefix: isGitHubPages ? `${basePath}/` : undefined,
  images: { unoptimized: true },
  transpilePackages: ['three'],
};

export default nextConfig;
