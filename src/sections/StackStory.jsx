import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { useClock } from '../lib/hooks'
import { layers, profile } from '../data/content'
import SplitWords from '../components/SplitWords'

const ease = [0.2, 0.7, 0.2, 1]

// Which overlay is showing for a given scroll position through the section.
function phaseFor(p) {
  if (p < 0.12) return { key: 'hero', focus: -1 }
  if (p < 0.3) return { key: 'split', focus: -1 }
  const i = Math.min(layers.length - 1, Math.floor(((p - 0.3) / 0.7) * layers.length))
  return { key: layers[i].id, focus: i }
}

function RotatingWord({ words }) {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2200)
    return () => clearInterval(id)
  }, [words.length, reduce])

  return (
    <span className="relative inline-block h-[1.2em] overflow-hidden align-top text-accent-deep">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.55, ease }}
          className="block whitespace-nowrap"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function HeroPanel() {
  const time = useClock(profile.timeZone)
  const reduce = useReducedMotion()
  const line = (text, delay) => (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="block"
        initial={reduce ? false : { y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease }}
      >
        {text}
      </motion.span>
    </span>
  )
  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  })

  return (
    <div className="max-w-[40rem]">
      <motion.div {...fade(0.1)} className="flex items-center gap-3">
        <span className="relative shrink-0">
          <img
            src={profile.portrait}
            alt={`Portrait of ${profile.name}`}
            width="600"
            height="824"
            className="h-12 w-12 rounded-full object-cover object-top ring-2 ring-white shadow-[0_6px_16px_-6px_rgb(16_112_126/0.5)] md:h-14 md:w-14"
          />
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-accent" aria-hidden="true" />
        </span>
        <p className="mono text-ink-3">
          {profile.location} — {time}
        </p>
      </motion.div>
      <h1 className="display mt-5 text-[clamp(3.2rem,1rem+6vw,7rem)]">
        {line(profile.first, 0.15)}{' '}
        {line(`${profile.last}.`, 0.28)}
      </h1>
      <motion.p {...fade(0.55)} className="mt-6 text-[clamp(1.4rem,1rem+1.4vw,2.2rem)] font-semibold leading-[1.2] tracking-tight">
        I build <RotatingWord words={profile.builds} />
      </motion.p>
      <motion.p {...fade(0.65)} className="mt-4 max-w-[42ch] text-lg text-ink-2">
        {profile.lede}
      </motion.p>
      <motion.div {...fade(0.75)} className="mt-8 flex flex-wrap gap-3">
        <a href="#work" className="btn btn-solid">
          See the work
        </a>
        <a href={profile.resume} target="_blank" rel="noopener" className="btn">
          Résumé ↗
        </a>
      </motion.div>
    </div>
  )
}

function SplitPanel() {
  return (
    <div className="max-w-[36rem]">
      <p className="mono text-accent-ink">Full stack, literally</p>
      <h2 className="display mt-4 text-[clamp(2.6rem,1rem+4vw,5rem)]">
        <SplitWords text="One feature." />
        <span className="block text-accent-deep">
          <SplitWords text="Every layer of it." delay={0.25} />
        </span>
      </h2>
      <p className="mt-6 max-w-[38ch] text-lg text-ink-2">
        A feature isn’t done until the screen, the API and the database agree. Keep scrolling to see what I build at each layer.
      </p>
    </div>
  )
}

function LayerPanel({ layer, index }) {
  return (
    <div className="max-w-[34rem]">
      <div className="flex items-center gap-3" aria-hidden="true">
        {layers.map((l, i) => (
          <span key={l.id} className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? 'w-12 bg-accent' : 'w-5 bg-line'}`} />
        ))}
      </div>
      <p className="mono mt-6 text-accent-ink">
        0{index + 1} / 0{layers.length} — {layer.name}
      </p>
      <h3 className="display mt-3 text-[clamp(2.3rem,1rem+3.2vw,4.4rem)]">
        <SplitWords text={layer.title} />
      </h3>
      <motion.p
        className="mt-6 max-w-[40ch] text-lg text-ink-2"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.6, ease }}
      >
        {layer.body}
      </motion.p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {layer.tools.map((tool, i) => (
          <motion.li
            key={tool}
            className="tag"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35 + i * 0.05, type: 'spring', stiffness: 300, damping: 20 }}
          >
            {tool}
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

export default function StackStory() {
  const section = useRef(null)
  const canvas = useRef(null)
  const scene = useRef(null)
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState({ key: 'hero', focus: -1 })
  const [webgl, setWebgl] = useState(true)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })

  // Build the scene once; run it only while the section is on screen.
  useEffect(() => {
    let disposed = false
    let api = null
    let io = null

    const layout = () => {
      if (!api) return
      const wide = window.innerWidth >= 1024
      api.setViewShift(wide ? 0.25 : 0, wide ? 0 : -0.22)
    }
    const onPointer = (e) => api?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1)
    // Phones and tablets get the lighter scene; only a mouse tilts it.
    const lite = !window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    // three.js arrives in its own chunk, and only once the page has painted
    // and gone quiet, so the hero text shows and responds first.
    const whenIdle = new Promise((resolve) => {
      const go = () => ('requestIdleCallback' in window ? requestIdleCallback(resolve, { timeout: 1500 }) : setTimeout(resolve, 300))
      if (document.readyState === 'complete') go()
      else window.addEventListener('load', go, { once: true })
    })
    whenIdle
      .then(() => (disposed ? null : import('../three/stackScene')))
      .then((mod) => mod && !disposed && createStackScene(mod))
      .then((s) => {
        if (!s) return
        if (disposed) return s.dispose()
        api = scene.current = s
        layout()
        s.setProgress(scrollYProgress.get())
        io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? s.start() : s.stop()))
        io.observe(section.current)
        // It arrives after the text, so fade it in rather than pop.
        if (canvas.current) canvas.current.style.opacity = '1'
      })
      .catch(() => setWebgl(false))

    function createStackScene({ createStackScene: create }) {
      return create(canvas.current, { reduced: !!reduce, lite })
    }

    window.addEventListener('resize', layout)
    if (fine) window.addEventListener('pointermove', onPointer, { passive: true })
    return () => {
      disposed = true
      io?.disconnect()
      window.removeEventListener('resize', layout)
      window.removeEventListener('pointermove', onPointer)
      api?.dispose()
      scene.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    scene.current?.setProgress(p)
    const next = phaseFor(p)
    scene.current?.setFocus(next.focus)
    setPhase((prev) => (prev.key === next.key ? prev : next))
  })

  const layerIndex = layers.findIndex((l) => l.id === phase.key)

  return (
    // Shorter on phones: less thumb travel through the same four moments.
    <section id="stack" ref={section} className="relative h-[400vh] lg:h-[520vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Soft abstract colour fields behind the forms. */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute right-[8%] top-[12%] h-[42vmax] w-[42vmax] rounded-full bg-[radial-gradient(circle,rgb(26_139_156/0.16),transparent_65%)]" />
          <div className="absolute bottom-[-10%] right-[28%] h-[34vmax] w-[34vmax] rounded-full bg-[radial-gradient(circle,rgb(159_216_223/0.35),transparent_65%)]" />
        </div>
        {webgl && <canvas ref={canvas} className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000" aria-hidden="true" />}
        {/* On phones the text sits over the lower half of the scene; fade the scene out behind it. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-paper via-paper/95 to-paper/0 lg:hidden" aria-hidden="true" />

        <div className="wrap relative z-10 flex h-full flex-col justify-end pb-16 pt-24 lg:justify-center lg:pb-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={phase.key}
              initial={phase.key === 'hero' ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.45, ease }}
              className="lg:max-w-[46%]"
            >
              {phase.key === 'hero' && <HeroPanel />}
              {phase.key === 'split' && <SplitPanel />}
              {layerIndex >= 0 && <LayerPanel layer={layers[layerIndex]} index={layerIndex} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {phase.key === 'hero' && (
          <div className="mono pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-3 lg:flex">
            Scroll — the stack opens
            <span className="relative h-10 w-px overflow-hidden bg-line">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[drip_1.6s_ease-in-out_infinite] bg-accent" />
            </span>
          </div>
        )}
      </div>
    </section>
  )
}
