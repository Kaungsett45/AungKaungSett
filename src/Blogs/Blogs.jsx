import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import SplitWords from '../components/SplitWords'
import { notesPage, posts } from '../data/content'
import { usePageMeta } from '../lib/seo'

export default function Blogs() {
  usePageMeta({ ...notesPage, path: '/blogs' })
  return (
    <section className="wrap pb-section pt-32 md:pt-40">
      <p className="mono text-accent-ink">Notes · written in Burmese</p>
      <h1 className="display mt-4 text-[clamp(3rem,1rem+7vw,7rem)]">
        <SplitWords text="Notes on React" />
      </h1>
      <p className="mt-6 max-w-[48ch] text-lg text-ink-2">
        Short explainers for developers starting out, written in Burmese.
      </p>

      <ul className="mt-14 grid gap-6 md:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={i * 0.08}>
            <Link
              to={p.slug}
              className="group flex h-full flex-col overflow-hidden rounded-3xl bg-paper-2 no-underline transition-transform duration-500 hover:-translate-y-1.5"
            >
              <div className="overflow-hidden">
                <img src={p.image} alt="" loading="lazy" className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="mono text-ink-3">{p.date}</p>
                <h2 className="mt-3 font-my text-xl font-bold leading-[1.7]" lang="my">
                  {p.titleMy}
                </h2>
                <p className="mt-1 text-ink-3">{p.title}</p>
                <span className="link-slide mt-auto self-start pt-5 font-semibold text-accent-ink">Read →</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
