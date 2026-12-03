/*
 * Article registry. To publish a new article:
 *   1. Write content/writing/<slug>.mdx (Markdown + JSX + raw HTML).
 *   2. Put its media in public/writing/<slug>/.
 *   3. Add an entry below. Newest first is not required; the index sorts by date.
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
  },
]

export function getArticle(slug) {
  return articles.find((a) => a.slug === slug)
}

export function getSortedArticles() {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date))
}
