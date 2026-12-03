// Shared identity used by the nav, metadata and structured data.
export const SITE_URL = 'https://joonaslindroos.com'
export const NAME = 'Joonas Lindroos'
export const TAGLINE = 'Software engineer · Machine learning · Aalto University'
export const DESCRIPTION =
  'Developer, student, builder. Software engineer focused on machine learning, studying at Aalto University: deep reinforcement learning, computer vision and full-stack projects.'
export const GITHUB_URL = 'https://github.com/johottaja'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/joonas-lindroos-917280230/'

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: NAME,
  url: SITE_URL,
  jobTitle: 'Software Engineer',
  description: DESCRIPTION,
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Aalto University' },
  knowsAbout: ['Machine learning', 'Reinforcement learning', 'Computer vision', 'Software engineering'],
  sameAs: [GITHUB_URL, LINKEDIN_URL],
}

// JSON-LD goes into a <script> tag; escape "<" so content can never close it early.
export function jsonLd(data) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') }
}
