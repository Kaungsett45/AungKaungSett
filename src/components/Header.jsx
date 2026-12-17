import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { nav, profile } from '../data/content'

// A floating glass capsule. Same small pill on every screen size; on phones
// the wordmark and résumé drop out so the links fit on one line.
export default function Header() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)

  // Tuck away while reading down the page; come back on the way up.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 200)
  })

  return (
    <motion.header
      className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-5"
      animate={{ y: hidden ? '-150%' : '0%', opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <nav className="glass pointer-events-auto flex max-w-full items-center gap-1 rounded-full p-1" aria-label="Main">
        <Link
          to="/"
          className="hidden rounded-full px-4 py-1.5 text-[0.8rem] font-bold tracking-[0.18em] text-accent-deep no-underline md:block"
          aria-label={`${profile.name}, home`}
        >
          PORTFOLIO
        </Link>

        <ul className="flex items-center overflow-x-auto [scrollbar-width:none]">
          {nav.map((l) => (
            <li key={l.href}>
              <Link
                to={l.href}
                className="block whitespace-nowrap rounded-full px-3 py-1.5 text-[0.8rem] font-medium text-ink no-underline transition-colors hover:bg-white/70 md:px-4 md:text-sm"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={profile.resume}
          target="_blank"
          rel="noopener"
          className="hidden rounded-full bg-accent-deep px-4 py-1.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#0b5a66] md:block"
        >
          Résumé
        </a>
      </nav>
    </motion.header>
  )
}
