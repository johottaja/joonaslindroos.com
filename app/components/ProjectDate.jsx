'use client'

import { useEffect, useState } from 'react'
import { formatMonth, formatRelative } from '../../content/projects'

// "Oct 2026 · 2 months ago". The relative part is added after mount so a cached page never shows a stale age.
export default function ProjectDate({ iso, className }) {
  const [relative, setRelative] = useState(null)
  useEffect(() => setRelative(formatRelative(iso)), [iso])

  return (
    <time dateTime={iso} className={className}>
      {formatMonth(iso)}
      {relative ? <span className="opacity-70"> · {relative}</span> : null}
    </time>
  )
}
