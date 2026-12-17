import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useFinePointer } from '../lib/hooks'

// A teal ring that trails the pointer and swells over anything clickable.
// The system cursor stays visible; this only adds to it.
export default function Cursor() {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 })
  const [hot, setHot] = useState(false)
  const [down, setDown] = useState(false)

  useEffect(() => {
    if (!fine || reduce) return
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const over = (e) => setHot(!!e.target.closest?.('a, button, [role="button"], video, .phone'))
    const press = () => setDown(true)
    const release = () => setDown(false)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    window.addEventListener('pointerdown', press)
    window.addEventListener('pointerup', release)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
    }
  }, [fine, reduce, x, y])

  if (!fine || reduce) return null

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[100] rounded-full border-2 border-accent"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{
        width: hot ? 56 : 28,
        height: hot ? 56 : 28,
        backgroundColor: hot ? 'rgba(26,139,156,0.12)' : 'rgba(26,139,156,0)',
        scale: down ? 0.8 : 1,
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      aria-hidden="true"
    />
  )
}
