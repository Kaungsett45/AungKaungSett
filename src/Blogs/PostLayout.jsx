import { Link, Outlet, useLocation } from 'react-router-dom'
import { posts } from '../data/content'
import { usePageMeta } from '../lib/seo'

// Frame around each older post: title, date and a way back.
export default function PostLayout() {
  const { pathname } = useLocation()
  const post = posts.find((p) => pathname.endsWith(p.slug))
  usePageMeta(
    post
      ? { title: `${post.title} — Aung Kaung Sett`, description: post.description, path: `/blogs/${post.slug}` }
      : { noindex: true }
  )

  return (
    <article className="wrap pb-section pt-32 md:pt-40">
      <div className="mx-auto max-w-3xl">
        <Link to="/blogs" className="link-slide font-semibold text-accent-ink">
          ← All notes
        </Link>
        {post && (
          <header className="mt-10 border-b border-line pb-8">
            <p className="mono text-ink-3">{post.date}</p>
            <h1 className="mt-3 font-my text-[clamp(1.8rem,1rem+3vw,3rem)] font-extrabold leading-[1.6]" lang="my">
              {post.titleMy}
            </h1>
            <p className="mt-1 text-lg text-ink-3">{post.title}</p>
          </header>
        )}
        <div className="post-body mt-10" lang="my">
          <Outlet />
        </div>
      </div>
    </article>
  )
}
