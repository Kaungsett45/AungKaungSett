import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import Reveal from '../components/Reveal'
import { useWide } from '../lib/hooks'
import { projects } from '../data/content'

// Plays only while at least half of it is on screen.
function AutoVideo({ src, poster, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const v = ref.current
    if (!v || reduce) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.5 })
    io.observe(v)
    return () => io.disconnect()
  }, [reduce])

  if (reduce) return <img src={poster} alt="" loading="lazy" className={className} />
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" className={className} aria-hidden="true" />
}

function Browser({ children }) {
  return (
    <div className="browser">
      <div className="browser__bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      {children}
    </div>
  )
}

// A CSS-drawn iPhone: titanium edge, black bezel, Dynamic Island, side buttons.
// The screenshots already carry their own status bar.
function IPhone({ src, alt, className = '', style }) {
  return (
    <motion.div className={`iphone ${className}`} style={style}>
      <div className="iphone__body">
        <span className="iphone__btn iphone__btn--action" aria-hidden="true" />
        <span className="iphone__btn iphone__btn--vol-up" aria-hidden="true" />
        <span className="iphone__btn iphone__btn--vol-down" aria-hidden="true" />
        <span className="iphone__btn iphone__btn--power" aria-hidden="true" />
        <div className="iphone__bezel">
          <div className="iphone__screen">
            <img src={src} alt={alt} loading="lazy" width="600" height="1305" />
            <span className="iphone__island" aria-hidden="true" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Home screen up front, map and detail tucked behind; they part as you scroll.
// Inside the sideways gallery the drift comes from the gallery's progress.
function PhoneTrio({ screens, drift, className = 'max-w-[600px]' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const own = useTransform(scrollYProgress, [0, 1], [-1, 1])
  const source = drift ?? own
  const lift = useTransform(source, [-1, 1], reduce ? [0, 0] : [30, -30])
  const sink = useTransform(source, [-1, 1], reduce ? [0, 0] : [-15, 25])
  const fanL = useTransform(source, [-1, 1], reduce ? [0, 0] : [24, -24])
  const fanR = useTransform(source, [-1, 1], reduce ? [0, 0] : [-24, 24])
  const [front, left, right] = screens

  return (
    <div ref={ref} className={`relative mx-auto flex w-full items-start justify-center pt-2 ${className}`}>
      <IPhone {...left} className="z-0 -mr-[7%] mt-[14%] w-[30%] -rotate-[7deg]" style={{ y: sink, x: fanL }} />
      <IPhone {...front} className="z-10 w-[38%]" style={{ y: lift }} />
      <IPhone {...right} className="z-0 -ml-[7%] mt-[14%] w-[30%] rotate-[7deg]" style={{ y: sink, x: fanR }} />
    </div>
  )
}

function Meta({ project, index }) {
  return (
    <p className="mono flex items-center gap-3 text-ink-3">
      <span className="text-accent-ink">{String(index + 1).padStart(2, '0')}</span>
      <span className="h-px w-6 bg-line" aria-hidden="true" />
      {project.category} · {project.year}
    </p>
  )
}

function Stack({ items }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <li key={s} className="tag">
          {s}
        </li>
      ))}
    </ul>
  )
}

function TextLinks({ project }) {
  if (!project.links.length) return null
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2">
      {project.links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener" className="link-slide font-semibold">
          {l.label}
          <span className="sr-only"> — {project.title}</span> ↗
        </a>
      ))}
    </div>
  )
}

// The lead case study: big card, three iPhones, store buttons.
function Featured({ project, index }) {
  return (
    <Reveal as="article" className="overflow-hidden rounded-[2rem] bg-paper-2">
      <div className="grid items-center gap-12 p-6 pb-10 sm:p-10 lg:grid-cols-12 lg:gap-8 lg:p-14">
        <div className="lg:col-span-5">
          <Meta project={project} index={index} />
          <h3 className="display mt-4 text-[clamp(2rem,1rem+2.8vw,3.75rem)]">{project.title}</h3>
          <p className="mt-5 max-w-[46ch] text-ink-2">{project.summary}</p>
          <div className="mt-6">
            <Stack items={project.stack} />
          </div>
          {project.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener"
                  className={`btn !min-h-11 !px-5 !py-2 text-sm ${i === 0 ? 'btn-solid' : ''}`}
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="lg:col-span-7">
          <PhoneTrio screens={project.screens} />
        </div>
      </div>
    </Reveal>
  )
}

// Other professional work: text beside a browser frame.
function Wide({ project, index }) {
  return (
    <Reveal as="article" className="overflow-hidden rounded-[2rem] bg-paper-2">
      <div className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
        <div className="lg:col-span-5">
          <Meta project={project} index={index} />
          <h3 className="display mt-4 text-[clamp(1.8rem,1rem+2vw,3rem)]">{project.title}</h3>
          <p className="mt-5 max-w-[46ch] text-ink-2">{project.summary}</p>
          <div className="mt-6">
            <Stack items={project.stack} />
          </div>
          <div className="mt-6">
            <TextLinks project={project} />
          </div>
        </div>
        <div className="lg:col-span-7">
          <Browser>
            {project.image ? (
              <img src={project.image.src} alt={project.image.alt} loading="lazy" width="1600" height="808" />
            ) : (
              <AutoVideo src={project.video} poster={project.poster} className="aspect-video w-full object-cover" />
            )}
          </Browser>
        </div>
      </div>
    </Reveal>
  )
}

// Personal projects: a compact grid.
function Small({ project, index, delay }) {
  return (
    <Reveal as="article" delay={delay} className="flex flex-col rounded-3xl border border-line p-4 sm:p-5">
      <Browser>
        <AutoVideo src={project.video} poster={project.poster} className="aspect-video w-full object-cover" />
      </Browser>
      <div className="flex flex-1 flex-col px-1 pt-6">
        <Meta project={project} index={index} />
        <h3 className="display mt-3 text-[1.6rem]">{project.title}</h3>
        <p className="mt-3 text-ink-2">{project.summary}</p>
        <div className="mt-5">
          <Stack items={project.stack} />
        </div>
        <div className="mt-auto pt-6">
          <TextLinks project={project} />
        </div>
      </div>
    </Reveal>
  )
}

// Text half of a gallery card.
function CardText({ project, index }) {
  return (
    <div className="flex h-full flex-col justify-center">
      <Meta project={project} index={index} />
      <h3 className="display mt-4 text-[clamp(2rem,1rem+2.4vw,3.4rem)]">{project.title}</h3>
      <p className="mt-5 max-w-[44ch] text-ink-2">{project.summary}</p>
      <div className="mt-6">
        <Stack items={project.stack} />
      </div>
      {project.links.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-3">
          {project.links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener"
              className={`btn !min-h-11 !px-5 !py-2 text-sm ${i === 0 ? 'btn-solid' : ''}`}
            >
              {l.label}
              <span className="sr-only"> — {project.title}</span> ↗
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

function CardMedia({ project, drift }) {
  if (project.screens) return <PhoneTrio screens={project.screens} drift={drift} className="max-w-[500px]" />
  return (
    <Browser>
      {project.image ? (
        <img src={project.image.src} alt={project.image.alt} loading="lazy" width="1600" height="808" />
      ) : (
        <AutoVideo src={project.video} poster={project.poster} className="aspect-video w-full object-cover" />
      )}
    </Browser>
  )
}

// Desktop: the section pins and the cards slide sideways as you scroll,
// leaning slightly with scroll speed.
function HorizontalGallery() {
  const section = useRef(null)
  const track = useRef(null)
  const reduce = useReducedMotion()
  const [distance, setDistance] = useState(0)
  const [current, setCurrent] = useState(1)

  useLayoutEffect(() => {
    const measure = () => setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { scrollYProgress, scrollY } = useScroll({ target: section, offset: ['start start', 'end end'] })
  // Hold briefly at each end so the first and last cards settle in full view.
  const x = useTransform(scrollYProgress, [0.04, 0.96], [0, -distance])
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 30 })
  const skew = useTransform(velocity, [-3000, 0, 3000], reduce ? [0, 0, 0] : [2.5, 0, -2.5], { clamp: true })
  const drift = useTransform(scrollYProgress, [0, 0.25], [-1, 1], { clamp: true })
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  useMotionValueEvent(scrollYProgress, 'change', (p) =>
    setCurrent(Math.min(projects.length, Math.floor(p * projects.length) + 1))
  )

  return (
    <section id="work" ref={section} style={{ height: `calc(100vh + ${distance}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="wrap mb-8 flex items-end justify-between">
          <h2 className="display text-[clamp(2.6rem,1rem+4vw,5.5rem)]">
            Selected <span className="text-accent-deep">work</span>
          </h2>
          <div className="mono flex w-48 flex-col gap-2 text-ink-3">
            <span>
              {String(current).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            <span className="h-[3px] w-full overflow-hidden rounded bg-line">
              <motion.span className="block h-full bg-accent" style={{ width: bar }} />
            </span>
          </div>
        </div>

        <motion.ul ref={track} className="flex w-max gap-8 pl-gutter pr-[12vw]" style={{ x, skewX: skew }}>
          {projects.map((p, i) => (
            <li
              key={p.id}
              className="grid h-[min(68vh,620px)] w-[min(82vw,1080px)] shrink-0 grid-cols-12 items-center gap-10 overflow-hidden rounded-[2rem] bg-paper-2 p-12"
            >
              <div className="col-span-5 h-full">
                <CardText project={p} index={i} />
              </div>
              <div className="col-span-7">
                <CardMedia project={p} drift={p.screens ? drift : undefined} />
              </div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

// Phones and tablets: the stacked layout.
function StackedGallery() {
  const professional = projects.filter((p) => p.category !== 'Personal')
  const personal = projects.filter((p) => p.category === 'Personal')
  const years = projects.map((p) => Number(p.year))

  return (
    <section id="work" className="wrap py-section">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="display text-[clamp(2.6rem,1rem+5vw,5.5rem)]">
          Selected <span className="text-accent-deep">work</span>
        </h2>
        <p className="mono text-ink-3">
          {projects.length} projects · {Math.min(...years)} — {Math.max(...years)}
        </p>
      </div>

      <div className="mt-12 space-y-6 md:mt-16">
        {professional.map((p) =>
          p.screens ? (
            <Featured key={p.id} project={p} index={projects.indexOf(p)} />
          ) : (
            <Wide key={p.id} project={p} index={projects.indexOf(p)} />
          )
        )}
      </div>

      {personal.length > 0 && (
        <>
          <p className="mono mt-20 text-ink-3">Earlier · personal projects</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {personal.map((p, i) => (
              <Small key={p.id} project={p} index={projects.indexOf(p)} delay={i * 0.08} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default function Work() {
  const wide = useWide()
  return wide ? <HorizontalGallery /> : <StackedGallery />
}
