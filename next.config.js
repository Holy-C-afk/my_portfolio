/** @type {import('next').NextConfig} */

// GitHub Pages serves the site from /my_portfolio; Vercel and local dev serve it from the root.
const isGithubPages = process.env.GITHUB_ACTIONS === 'true'
const basePath = isGithubPages ? '/my_portfolio' : ''

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath,
  assetPrefix: isGithubPages ? '/my_portfolio/' : undefined,
}

module.exports = nextConfig
