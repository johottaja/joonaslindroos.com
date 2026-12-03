'use client'

import { useEffect, useRef } from 'react'

/*
 * Single-image parallax behind the article header (wide screens only, see article.css).
 * The image moves at (1 - SPEED) of the scroll rate, so the article slides up over it.
 */
const SPEED = 0.35

export default function HeroParallax({ src }) {
  const imgRef = useRef(null)

  useEffect(() => {
    const img = imgRef.current
    if (!img) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const wide = window.matchMedia('(min-width: 900px)')

    let frame = 0
    const update = () => {
      frame = 0
      if (reduceMotion.matches || !wide.matches) {
        img.style.transform = ''
        return
      }
      // Stop once the hero has scrolled out of view.
      const y = Math.min(window.scrollY, window.innerHeight)
      img.style.transform = `translate3d(0, ${y * SPEED}px, 0)`
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="article-hero-media" aria-hidden="true">
      <picture>
        {/* The hero is hidden below 900px; give narrow screens a 1px placeholder so they skip the download. */}
        <source media="(max-width: 899px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
        <img ref={imgRef} src={src} alt="" fetchPriority="high" decoding="async" />
      </picture>
    </div>
  )
}
