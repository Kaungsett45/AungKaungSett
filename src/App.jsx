import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import Header from './components/Header'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import Loader from './components/Loader'

// Smooth, weighted scrolling for mouse and trackpad. Touch screens keep the
// phone's own momentum scrolling, which is already smooth and costs nothing;
// in-page links there glide through CSS scroll-behavior instead.
// Skipped for anyone who asks for reduced motion.
function useSmoothScroll() {
  const lenis = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const l = new Lenis({ lerp: 0.1, smoothWheel: true })
    lenis.current = l
    let raf = requestAnimationFrame(function loop(t) {
      l.raf(t)
      raf = requestAnimationFrame(loop)
    })

    // In-page links glide instead of jumping.
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]')
      if (!a) return
      const target = a.getAttribute('href') === '#top' ? 0 : document.querySelector(a.getAttribute('href'))
      if (target === null) return
      e.preventDefault()
      l.scrollTo(target, { offset: 0, duration: 1.4 })
    }
    document.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('click', onClick)
      l.destroy()
      lenis.current = null
    }
  }, [])

  return lenis
}

// Route changes start at the top, unless they point at a section.
function useScrollOnNavigate(lenis) {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const el = hash ? document.getElementById(hash.slice(1)) : null
    if (lenis.current) lenis.current.scrollTo(el ?? 0, { immediate: !el })
    else if (el) el.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, lenis])
}

export default function App() {
  const lenis = useSmoothScroll()
  useScrollOnNavigate(lenis)

  return (
    <div id="top">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent-deep focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Loader />
      <Cursor />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
