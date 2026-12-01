import { REPO, catches, steps, footerLinks } from './content.js'

const GetIt = ({ href = REPO }) => <a className="btn btn--primary" href={href}>Get it on GitHub</a>

function Screen({ src, width, height, alt, hero = false }) {
  return (
    <figure className={hero ? 'screen screen--hero' : 'screen'}>
      <img src={src} width={width} height={height} alt={alt} fetchPriority={hero ? 'high' : undefined} />
    </figure>
  )
}

function Masthead() {
  return (
    <header className="mast container">
      <a className="wordmark" href="/" aria-label="Pingback home">
        <img src="/img/mark.svg" alt="" width="28" height="34" />
        <span>Pingback</span>
      </a>
      <nav aria-label="Main">
        <a href="#run">Run it</a>
        <a href={REPO}>GitHub</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-head">
      <div className="hero-text">
        <h1 id="hero-head">Know first. Tell everyone.</h1>
        <p className="lead">A tiny self-hosted watchdog with a public status page.</p>
        <div className="actions">
          <GetIt />
          <a className="btn" href="#run">Run it</a>
        </div>
        <p className="facts"><span>Rust</span><span>MIT</span><span>4 MB image</span></p>
      </div>
      <Screen hero src="/img/status-page.png" width={1920} height={1520}
        alt="A Pingback status page: an all-clear banner and 90 days of uptime bars for a group of services" />
    </section>
  )
}

function Board() {
  return (
    <section className="board" aria-labelledby="board-head">
      <div className="container">
        <h2 id="board-head">What it catches, and when.</h2>
        <table>
          <thead><tr><th scope="col">When</th><th scope="col">Pingback says</th><th scope="col" className="num">How fast</th></tr></thead>
          <tbody>
            {catches.map((c) => (
              <tr key={c.when}><td>{c.when}</td><td>{c.says}</td><td className="num fig">{c.fast}</td></tr>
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
    <section className="grid-sec container" aria-labelledby="grid-head">
      <h2 id="grid-head">One small program does all of it.</h2>
      <div className="bento">
        <article className="tile tile--wide">
          <h3>A status page people can follow</h3>
          <p>Groups, 90 days of history and incidents, on its own address. Visitors subscribe for email updates.</p>
          <a href="https://status.sunleaf.dev">See one live</a>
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
          <p>A static binary on an empty image, read-only, every capability dropped.</p>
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
            <li key={i}><span className="step">{i + 1}</span>{s.code ? <code>{s.code}</code> : s.text}</li>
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
