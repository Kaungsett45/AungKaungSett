import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

// Fades and slides its children into place the first time they scroll into view.
export default function Reveal({ as = 'div', delay = 0, y = 28, x = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const reduce = useReducedMotion()
  const Tag = motion[as]

  return (
    <Tag
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y: x ? 0 : y, x }}
      animate={inView || reduce ? { opacity: 1, y: 0, x: 0 } : undefined}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
