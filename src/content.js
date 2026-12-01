// Everything the page says, in one place. Each figure is Pingback's documented default.
export const REPO = 'https://github.com/hoperobert/pingback'

export const catches = [
  { when: 'A container exits, turns unhealthy or is OOM-killed', says: 'down', fast: 'same second' },
  { when: 'A URL or port stops answering', says: 'down', fast: '2 checks' },
  { when: 'A page loads but one of its scripts is missing', says: 'down', fast: '2 checks' },
  { when: 'A fallback deploy answers with the wrong header', says: 'down, naming it', fast: '2 checks' },
  { when: 'A certificate is about to expire', says: 'a warning', fast: '14 days out' },
]

export const steps = [
  { code: 'docker compose up -d' },
  { text: 'Open the panel and set a password.' },
  { text: 'Pick what to watch.' },
]

export const footerLinks = [
  { label: 'Source', href: REPO },
  { label: 'Docs', href: `${REPO}#readme` },
  { label: 'Issues', href: `${REPO}/issues` },
  { label: 'MIT licence', href: `${REPO}/blob/main/LICENSE` },
]
