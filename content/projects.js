/*
 * Project registry for the homepage.
 *   featured: the strongest current work, shown in the scroll-driven "Built along the way" section.
 *   earlier:  the long road here, shown as a timeline below it.
 * `what` = what it is, `how` = how it works, `stack` = tools. Dates are ISO (YYYY-MM-DD).
 */
export const featuredProjects = [
  {
    id: 'centipede-rl',
    title: 'Centipede RL',
    image: '/images/centipede-rl.webp',
    href: 'https://github.com/johottaja/centipede-ml',
    external: true,
    linkLabel: 'Code on GitHub',
    date: '2026-10-18',
    what: 'A from-scratch Centipede clone and a deep Q-learning agent trained until it plays at a superhuman level.',
    how: 'Distributional C51 DQN with double Q-learning, dueling heads, prioritized replay and n-step returns, on a custom CNN over occupancy grids.',
    stack: ['PyTorch', 'Stable-Baselines3', 'Gymnasium', 'Pygame'],
  },
  {
    id: 'stereo-trajectory',
    title: 'Stereo Trajectory Reconstruction',
    image: '/images/stereotracker.webp',
    href: '/articles/stereo-trajectory-reconstruction/',
    external: false,
    linkLabel: 'Read the write-up',
    date: '2026-07-29',
    what: 'Framerate-invariant stereo ball tracking and 3D ballistic flight-path reconstruction from two consumer cameras.',
    how: 'YOLO pose estimation, a stacked-GRU throw detector, MOG2 motion masks, homography-based calibration, temporal alignment and stereo triangulation.',
    stack: ['Python', 'OpenCV', 'PyTorch', 'MediaPipe', 'Three.js'],
  },
  {
    id: 'neural-networks',
    title: 'Neural Networks from Scratch',
    image: '/images/neuralnetworks.webp',
    href: 'https://github.com/johottaja/py-neural-networks',
    external: true,
    linkLabel: 'Code on GitHub',
    date: '2024-12-01',
    what: 'Neural networks built from first principles: perceptrons, forward passes and backpropagation.',
    how: 'Every layer, gradient and training step written by hand in NumPy, with no ML framework underneath.',
    stack: ['Python', 'NumPy'],
  },
]

export const earlierProjects = [
  {
    id: 'ai-video',
    title: 'AI Video Generator',
    href: 'https://github.com/johottaja/AI-videos',
    external: true,
    linkLabel: 'Code',
    date: '2023-11-01',
    what: 'Turns a theme into a short video: ChatGPT writes image prompts, Leonardo.ai renders them, a human picks the best, and the edit is automated.',
    stack: ['Python', 'OpenAI API', 'MoviePy', 'Tkinter'],
  },
  {
    id: 'fax-or-cap',
    title: 'Fax or Cap',
    href: 'https://test.joonaslindroos.com',
    external: true,
    linkLabel: 'Live demo',
    date: '2022-06-01',
    what: 'A web app for posting statements and voting on whether they are true. Built to learn databases and SQL hands-on.',
    stack: ['Node.js', 'Express', 'MySQL', 'EJS'],
  },
  {
    id: 'pvp-snake',
    title: 'Two Player Snake',
    href: '/snake/pvp/',
    external: false,
    linkLabel: 'Play',
    date: '2021-03-15',
    what: 'Real-time multiplayer snake over the internet, plus local play on one keyboard. Outmanoeuvre the other player.',
    stack: ['Node.js', 'WebSockets', 'Express'],
  },
  {
    id: 'snake',
    title: 'One Player Snake',
    href: '/snake/comp/',
    external: false,
    linkLabel: 'Play',
    date: '2020-08-10',
    what: 'Server-run snake with a global leaderboard, built to get to grips with backend development.',
    stack: ['Node.js', 'WebSockets', 'Express'],
  },
  {
    id: 'text-animation',
    title: 'Text Spread Animation',
    href: '/textspread/',
    external: false,
    linkLabel: 'Try it',
    date: '2019-11-20',
    what: 'Particles that assemble into text. The hard part was turning font outlines into points on a canvas without losing legibility.',
    stack: ['JavaScript', 'Canvas'],
  },
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// "Oct 2026"
export function formatMonth(iso) {
  const [y, m] = iso.split('-').map(Number)
  return `${MONTHS[m - 1]} ${y}`
}

// "2 months ago" (computed in the browser so it never goes stale in a cached page).
export function formatRelative(iso, now = new Date()) {
  const [y, m, d] = iso.split('-').map(Number)
  const days = Math.floor((now - new Date(y, m - 1, d)) / 86_400_000)
  if (days < 1) return 'today'
  if (days < 30) return `${days} day${days === 1 ? '' : 's'} ago`
  const months = Math.floor(days / 30.44)
  if (months < 12) return `${months} month${months === 1 ? '' : 's'} ago`
  const years = Math.floor(months / 12)
  return `${years} year${years === 1 ? '' : 's'} ago`
}
