'use client'

import { useEffect, useRef, useState } from 'react'

// Vertical centre of an entry's dot, relative to the top of .toc-track.
const DOT_OFFSET = 13
// .toc-rail is inset 4px from the top of the track.
const RAIL_INSET = 4

/*
 * Built from the rendered headings (rehype-slug gives them ids), so any article
 * gets a TOC without extra markup. Hidden below 1240px via CSS.
 *
 * The rail fills down to the dot of the heading currently being read.
 */
export default function TableOfContents({ containerSelector = '.article-body' }) {
  const [headings, setHeadings] = useState([])
  const [activeId, setActiveId] = useState(null)
  const [fill, setFill] = useState(0)
  const trackRef = useRef(null)
  const updateRef = useRef(() => {})

  useEffect(() => {
    const container = document.querySelector(containerSelector)
    if (!container) return
    const els = [...container.querySelectorAll('h2[id], h3[id]')]
    setHeadings(els.map((el) => ({ id: el.id, text: el.textContent, level: el.tagName === 'H2' ? 2 : 3 })))

    let frame = 0
    const update = () => {
      frame = 0
      // Active = last heading that has passed the upper third of the viewport.
      const line = window.innerHeight * 0.3
      const tops = els.map((el) => el.getBoundingClientRect().top)
      let index = -1
      for (let i = 0; i < tops.length && tops[i] <= line; i++) index = i
      setActiveId(index >= 0 ? els[index].id : null)

      // The rail fill ends exactly at the active entry's dot.
      const item = index >= 0 ? trackRef.current?.querySelector(`li[data-id="${els[index].id}"]`) : null
      setFill(item ? Math.max(0, item.offsetTop + DOT_OFFSET - RAIL_INSET) : 0)
    }
    updateRef.current = update
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [containerSelector])

  // Entries move while subsections expand and collapse; re-measure as the list resizes.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const remeasure = () => updateRef.current()
    const ro = new ResizeObserver(remeasure)
    ro.observe(track)
    // A collapse and an expand can cancel out in total height, so also catch the end of each.
    track.addEventListener('transitionend', remeasure)
    return () => {
      ro.disconnect()
      track.removeEventListener('transitionend', remeasure)
    }
  }, [headings.length])

  if (headings.length === 0) return null

  // Each entry's owning h2. Subsections only show for the section being read.
  let section = null
  const sectionOf = headings.map((h) => (h.level === 2 ? (section = h.id) : section))
  const activeSection = sectionOf[headings.findIndex((h) => h.id === activeId)] ?? null

  const onClick = (e, id) => {
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <nav className="toc" aria-label="Table of contents">
      <p className="toc-label">Contents</p>
      <div className="toc-track" ref={trackRef}>
        <div className="toc-rail" aria-hidden="true">
          <div className="toc-rail-fill" style={{ height: `${fill}px` }} />
        </div>
        <ol>
          {headings.map((h, i) => {
            const state =
              h.id === activeId ? 'active' : h.id === activeSection ? 'section' : undefined
            const open = h.level === 2 || sectionOf[i] === activeSection
            return (
              <li key={h.id} data-id={h.id} className={`toc-l${h.level}`} data-state={state} data-open={open} aria-hidden={!open || undefined}>
                <a
                  href={`#${h.id}`}
                  onClick={(e) => onClick(e, h.id)}
                  aria-current={h.id === activeId ? 'location' : undefined}
                  tabIndex={open ? undefined : -1}
                >
                  {h.text}
                </a>
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}
