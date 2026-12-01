import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/site.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main className="container lost">
      <h1>This page is down.</h1>
      <p className="lead">The rest of the site isn’t.</p>
      <a className="btn btn--primary" href="/">Back to Pingback</a>
    </main>
  </StrictMode>,
)
