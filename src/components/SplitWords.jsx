import { motion, useReducedMotion } from 'framer-motion'

// Words rise into place one after another from behind a mask.
export default function SplitWords({ text, delay = 0, stagger = 0.06 }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')

  return (
    <span className="inline">
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: '105%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: delay + i * stagger, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
