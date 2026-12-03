const createMDX = require('@next/mdx')

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  assetPrefix: '',
  pageExtensions: ['js', 'jsx', 'md', 'mdx'],
}

// Plugins are passed by name (strings) so they work with Turbopack.
const withMDX = createMDX({
  options: {
    remarkPlugins: ['remark-gfm', 'remark-math'],
    rehypePlugins: ['rehype-slug', 'rehype-katex'],
  },
})

module.exports = withMDX(nextConfig)
