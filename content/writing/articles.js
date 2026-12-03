/*
 * Article registry. To publish a new article:
 *   1. Write content/writing/<slug>.mdx (Markdown + JSX + raw HTML).
 *   2. Put its media in public/writing/<slug>/.
 *   3. Add an entry below. Newest first is not required; the index sorts by date.
 *      `ogImage` (optional) is the 1200x630 JPEG used for link previews; `cover` is used if absent.
 */
export const articles = [
  {
    slug: 'stereo-trajectory-reconstruction',
    title: 'Framerate Invariant Stereo Trajectory Reconstruction: Technical breakdown',
    description:
      'This project originated at a hackathon focused on applying machine learning to social environments.',
    date: '2026-07-29',
    tags: ['opencv', 'machine-learning', 'camera-calibration', 'computer-vision', 'python'],
    cover: '/writing/stereo-trajectory-reconstruction/ballistic-simulation.poster.webp',
    ogImage: '/writing/stereo-trajectory-reconstruction/og.jpg',
  },
]

export function getArticle(slug) {
  return articles.find((a) => a.slug === slug)
}

export function getSortedArticles() {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date))
}
