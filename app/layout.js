import './globals.css'
import { SITE_URL, NAME, TAGLINE, DESCRIPTION } from './site'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${NAME} | Software engineer, machine learning`,
    template: `%s | ${NAME}`,
  },
  description: DESCRIPTION,
  applicationName: NAME,
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  robots: { index: true, follow: true },
  alternates: {
    canonical: '/',
    types: { 'application/rss+xml': '/articles/feed.xml' },
  },
  openGraph: {
    title: NAME,
    description: TAGLINE,
    siteName: NAME,
    locale: 'en_US',
    type: 'website',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: NAME,
    description: TAGLINE,
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
}

export default function RootLayout({ children }) {
  return (
    <html className="dark overscroll-none" lang="en">
      <head>
        <link rel="icon" href="/images/favicon.ico" />
        <link rel="preload" href="/fonts/New_Amsterdam/NewAmsterdam-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="bg-neutral-950 text-white overscroll-none overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
