const createMDX = require('@next/mdx')

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  assetPrefix: '',
  pageExtensions: ['js', 'jsx', 'md', 'mdx'],
  // /writing was renamed to /articles; keep old links (and search rankings) working.
  async redirects() {
    return [
      { source: '/writing', destination: '/articles/', permanent: true },
      // Article pages only; media in public/writing/ (paths with a file extension) is served as-is.
      { source: '/writing/:slug([^./]+)', destination: '/articles/:slug/', permanent: true },
    ]
  },
}

// Plugins are passed by name (strings) so they work with Turbopack.
const withMDX = createMDX({
  options: {
    remarkPlugins: ['remark-gfm', 'remark-math'],
    rehypePlugins: ['rehype-slug', 'rehype-katex'],
  },
})

module.exports = withMDX(nextConfig)
