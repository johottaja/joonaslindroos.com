'use client'

import { useEffect, useRef, useState } from 'react'

/*
 * Looping, muted clip that behaves like a GIF but weighs a fraction of one.
 * Nothing downloads until the clip nears the viewport, and it pauses when off screen.
 * With prefers-reduced-motion it shows the poster and native controls instead of autoplaying.
 */
export default function Video({ src, poster, width, height, label, size, children }) {
  const ref = useRef(null)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mq.matches)
    if (mq.matches) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { rootMargin: '200px 0px' }
    )
    io.observe(video)
    return () => io.disconnect()
  }, [])

  return (
    <figure className={size}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        controls={reduceMotion}
        aria-label={label}
      />
      {children ? <figcaption>{children}</figcaption> : null}
    </figure>
  )
}
