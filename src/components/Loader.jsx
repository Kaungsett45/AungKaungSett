import { useEffect, useState } from 'react'
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { layers } from '../data/content'

const KEY = 'loader-seen'

function seen() {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

// One layer's bar: fills while the counter passes its stretch.
// Driven by a motion value, so it animates without re-rendering React.
function Bar({ count, index }) {
  const fill = useTransform(count, (v) => Math.min(1, Math.max(0, (v - index * 30) / 40)))
  return (
    <span className="h-3 flex-1 overflow-hidden rounded-full bg-paper-2">
      <motion.span className="block h-full origin-left rounded-full bg-accent" style={{ scaleX: fill }} />
    </span>
  )
}

// First visit per tab: the three layers fill in, the counter runs to 100,
// then the curtain lifts. Kept short so the page underneath shows quickly.
export default function Loader() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => !reduce && !seen())
  const count = useMotionValue(0)
  const shown = useTransform(count, (v) => Math.round(v))

  useEffect(() => {
    if (!show) return
    document.documentElement.classList.add('loading')
    const controls = animate(count, 100, {
      duration: 1,
      ease: [0.6, 0, 0.3, 1],
      onComplete: () => {
        try {
          sessionStorage.setItem(KEY, '1')
        } catch {
          // Shows again next visit; harmless.
        }
        setTimeout(() => setShow(false), 120)
      },
    })
    return () => controls.stop()
  }, [show, count])

  useEffect(() => {
    if (!show) document.documentElement.classList.remove('loading')
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-paper p-gutter"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.65, ease: [0.7, 0, 0.2, 1] }}
          aria-hidden="true"
        >
          <p className="mono pt-4 text-ink-3">Assembling the stack</p>
          <div className="mx-auto w-full max-w-md space-y-3">
            {layers.map((l, i) => (
              <div key={l.id} className="flex items-center gap-4">
                <span className="mono w-24 text-ink-3">{l.name}</span>
                <Bar count={count} index={i} />
              </div>
            ))}
          </div>
          <p className="display self-end text-[clamp(4rem,2rem+10vw,11rem)] tabular-nums text-accent-deep">
            <motion.span>{shown}</motion.span>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
