import { Link } from 'react-router-dom'
import SplitWords from '../components/SplitWords'
import { usePageMeta } from '../lib/seo'

export default function NotFound() {
  usePageMeta({ title: 'Page not found — Aung Kaung Sett', description: 'This page doesn’t exist, or it moved.', noindex: true })
  return (
    <section className="wrap flex min-h-[85svh] flex-col items-start justify-center pt-28">
      <p className="mono text-accent-ink">Error 404</p>
      <h1 className="display mt-4 text-[clamp(4rem,2rem+12vw,13rem)]">
        <SplitWords text="Lost a layer." />
      </h1>
      <p className="mt-6 text-lg text-ink-2">This page doesn’t exist, or it moved.</p>
      <Link to="/" className="btn btn-solid mt-8">
        ← Back home
      </Link>
    </section>
  )
}
