// Everything the page says, in one place. Each figure is Pingback's documented default.
export const REPO = 'https://github.com/hoperobert/pingback'
export const LIVE_STATUS = 'https://status.sunleaf.dev'

// tone: how the badge in "Pingback says" is coloured.
export const catches = [
  { when: 'A container exits, turns unhealthy or is OOM-killed', says: 'down', tone: 'down', fast: 'same second' },
  { when: 'A URL or port stops answering', says: 'down', tone: 'down', fast: '2 checks' },
  { when: 'A page loads but one of its scripts is missing', says: 'down', tone: 'down', fast: '2 checks' },
  { when: 'A fallback deploy answers with the wrong header', says: 'down, naming it', tone: 'down', fast: '2 checks' },
  { when: 'Something is already down when Pingback starts', says: 'down', tone: 'down', fast: '2 checks' },
  { when: 'A certificate is about to expire', says: 'a warning', tone: 'warn', fast: '14 days out' },
  { when: 'It comes back', says: 'recovered, with how long it was down', tone: 'up', fast: 'just as fast' },
]

export const steps = [
  { code: `git clone ${REPO}`, text: 'Get the code.' },
  { code: 'cd pingback && docker compose up -d --build', text: 'Build and start it: one small image.' },
  { text: 'Open the panel the log points to, give it the setup code, and set a password.' },
  { text: 'Pick what to watch. Nothing is watched until you do.' },
]

export const footerLinks = [
  { label: 'Source', href: REPO },
  { label: 'Docs', href: `${REPO}#readme` },
  { label: 'Issues', href: `${REPO}/issues` },
  { label: 'MIT licence', href: `${REPO}/blob/main/LICENSE` },
]
