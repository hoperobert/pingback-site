import { useState } from 'react'
import { REPO, LIVE_STATUS, catches, steps, footerLinks } from './content.js'

const GitHubIcon = () => (
  <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/></svg>
)

const GetIt = ({ href = REPO }) => <a className="btn btn--primary" href={href}><GitHubIcon />Get it on GitHub</a>

function Copy({ text }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setDone(true)
      setTimeout(() => setDone(false), 1600)
    } catch { /* no clipboard: the command is still there to select */ }
  }
  return (
    <button type="button" className="copy" onClick={copy} aria-label={`Copy: ${text}`}>
      {done ? 'Copied' : 'Copy'}
    </button>
  )
}

function Screen({ src, width, height, alt, hero = false }) {
  return (
    <figure className={hero ? 'screen screen--hero' : 'screen'}>
      <img src={src} width={width} height={height} alt={alt} fetchPriority={hero ? 'high' : undefined} />
    </figure>
  )
}

function Masthead() {
  return (
    <div className="mast-wrap">
    <header className="mast container">
      <a className="wordmark" href="/" aria-label="Pingback home">
        <img src="/img/mark.svg" alt="" width="28" height="34" />
        <span>Pingback</span>
      </a>
      <nav aria-label="Main">
        <a href="#catches">What it catches</a>
        <a href="#features">Features</a>
        <a href="#run">Run it</a>
        <a href={REPO}>GitHub</a>
      </nav>
    </header>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-head">
      <div className="hero-text">
        <h1 id="hero-head">Know first. Tell <span className="nowrap">everyone.</span></h1>
        <p className="lead">A tiny self-hosted watchdog with a public status page.</p>
        <p className="sub">It watches your containers, URLs and ports, messages Telegram the moment one drops, and keeps a status page your users can follow.</p>
        <div className="actions">
          <GetIt />
          <a className="btn" href={LIVE_STATUS}>See a live status page</a>
        </div>
        <ul className="facts" aria-label="At a glance"><li>Rust</li><li>MIT</li><li>4 MB image</li><li>No database</li></ul>
      </div>
      <Screen hero src="/img/status-page.png" width={1920} height={1520}
        alt="A Pingback status page: an all-clear banner and 90 days of uptime bars for a group of services" />
    </section>
  )
}

function Board() {
  return (
    <section className="board" id="catches" aria-labelledby="board-head">
      <div className="container">
        <h2 id="board-head">What it catches, and when.</h2>
        <table>
          <thead><tr><th scope="col">When</th><th scope="col">Pingback says</th><th scope="col" className="num">How fast</th></tr></thead>
          <tbody>
            {catches.map((c) => (
              <tr key={c.when}><td>{c.when}</td><td><span className={`says says--${c.tone}`}>{c.says}</span></td><td className="num fig">{c.fast}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="note">Checks run every 5 seconds by default. Containers come from Docker’s event stream, so there’s nothing to poll.</p>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className="grid-sec container" id="features" aria-labelledby="grid-head">
      <h2 id="grid-head">One small program does all of it.</h2>
      <div className="bento">
        <article className="tile tile--wide">
          <h3>A status page people can follow</h3>
          <p>Groups, 90 days of history and incidents, on its own address. Visitors subscribe for email updates.</p>
          <a href={LIVE_STATUS}>See one live</a>
        </article>
        <article className="tile tile--ink">
          <p className="fig big">4 MB</p>
          <p>of memory, on one thread. No database: a few JSON files in a volume.</p>
        </article>
        <article className="tile">
          <h3>Alerts that arrive</h3>
          <p>Telegram, queued and retried for a day if Telegram is down.</p>
        </article>
        <article className="tile">
          <h3>Quiet when it’s blind</h3>
          <p>If its own host loses the internet, it says so once instead of calling everything down.</p>
        </article>
        <article className="tile tile--tall">
          <h3>An agent can post incidents</h3>
          <pre><code>{`curl -X POST $HOST/api/incidents \\
  -H "x-pingback-token: $KEY" \\
  -d '{"title":"API errors",
       "impact":"major"}'`}</code></pre>
          <p>Its key opens incidents and nothing else.</p>
        </article>
        <article className="tile tile--wide">
          <h3>Locked down</h3>
          <p>A static binary on an empty image, read-only, every capability dropped. The panel stays shut until you set a password with the setup code from the log.</p>
        </article>
      </div>
    </section>
  )
}

function Run() {
  return (
    <section className="run container" id="run" aria-labelledby="run-head">
      <div className="run-text">
        <h2 id="run-head">Running in a minute.</h2>
        <ol className="route">
          {steps.map((s, i) => (
            <li key={i}>
              <span className="step" aria-hidden="true">{i + 1}</span>
              <div className="step-body">
                {s.code ? <><span className="step-note">{s.text}</span><span className="cmd"><code>{s.code}</code><Copy text={s.code} /></span></> : s.text}
              </div>
            </li>
          ))}
        </ol>
        <GetIt href={`${REPO}#run-it`} />
      </div>
      <Screen src="/img/panel.png" width={1920} height={1240}
        alt="The Pingback panel: a list of watches, each with its status and the last hour of checks" />
    </section>
  )
}

function Footer() {
  return (
    <footer className="foot">
      <div className="container">
        <p className="foot-mark">Pingback</p>
        <p className="foot-line">A tiny self-hosted watchdog with a public status page. Free and open source, under the MIT licence.</p>
        <nav className="foot-links" aria-label="Footer">
          {footerLinks.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
        </nav>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Masthead />
      <main>
        <Hero />
        <Board />
        <Features />
        <Run />
      </main>
      <Footer />
    </>
  )
}
