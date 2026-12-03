import { Source_Serif_4, JetBrains_Mono } from 'next/font/google'
import SiteNav from '@/components/SiteNav.jsx'
import 'katex/dist/katex.min.css'
import './article.css'

const serif = Source_Serif_4({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-article-serif', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-article-mono', display: 'swap' })

// Long-form reading: allow pinch zoom (the root layout disables it for the games).
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function ArticlesLayout({ children }) {
  return (
    <div className={`writing-root ${serif.variable} ${mono.variable}`}>
      <SiteNav />
      {children}
    </div>
  )
}
