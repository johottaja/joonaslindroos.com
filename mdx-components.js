import { articleComponents } from './app/writing/components/ArticleComponents'

// Required by @next/mdx in the App Router. Every .mdx file gets these components.
export function useMDXComponents(components) {
  return { ...articleComponents, ...components }
}
