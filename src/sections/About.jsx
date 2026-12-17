import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Reveal from '../components/Reveal'
import { profile } from '../data/content'

// Each word brightens as the paragraph scrolls through the viewport.
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {children}&nbsp;
    </motion.span>
  )
}

function ScrollLitText({ text }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')

  if (reduce) return <p className="display text-[clamp(2rem,1rem+3.6vw,4.4rem)] !leading-[1.05]">{text}</p>

  return (
    <p ref={ref} className="display text-[clamp(2rem,1rem+3.6vw,4.4rem)] !leading-[1.05]">
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  )
}

export default function About() {
  return (
    <section id="about" className="wrap py-section">
      <p className="mono text-accent-ink">About</p>
      <div className="mt-6 max-w-[1050px]">
        <ScrollLitText text={profile.statement} />
      </div>

      <div className="mt-20 grid gap-12 md:grid-cols-12 md:gap-12">
        {/* A modest photo card: present, but the words lead. */}
        <Reveal className="md:col-span-4 lg:col-span-3">
          <figure className="max-w-[260px] md:max-w-none">
            <div className="overflow-hidden rounded-3xl bg-paper-2 p-2">
              <img
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                width="600"
                height="824"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-[1.1rem] object-cover object-top"
              />
            </div>
            <figcaption className="mono mt-3 text-ink-3">
              {profile.name} · {profile.location}
            </figcaption>
          </figure>
        </Reveal>
        <Reveal delay={0.08} className="space-y-5 text-lg text-ink-2 md:col-span-8 lg:col-span-5">
          {profile.about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>
        <div className="md:col-span-12 lg:col-span-4">
          <dl>
            {profile.facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.08} className="flex flex-col gap-1 border-t border-line py-5 sm:flex-row sm:items-baseline sm:justify-between">
                <dt className="mono text-ink-3">{f.label}</dt>
                <dd className="text-lg font-semibold sm:text-right">{f.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
