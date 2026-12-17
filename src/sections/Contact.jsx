import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { contact, socials } from '../data/content'

// A compact sign-off: one line of invitation, the email, and the links.
export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  return (
    <section id="contact" className="pt-section">
      <div className="wrap">
        <div className="border-t border-line pt-12 md:pt-16">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mono text-accent-ink">Contact</p>
              <h2 className="display mt-4 text-[clamp(2rem,1.4rem+2vw,3rem)]">Let’s build something.</h2>
              <p className="mt-3 text-ink-2">
                Phone:{' '}
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="link-slide font-semibold text-ink">
                  {contact.phone}
                </a>
              </p>
            </div>

            <div className="relative">
              <button type="button" onClick={copy} className="btn btn-solid" aria-label={`Copy ${contact.email}`}>
                {contact.email}
                <span aria-hidden>⧉</span>
              </button>
              <AnimatePresence>
                {copied && (
                  <motion.span
                    role="status"
                    className="absolute -top-9 left-0 rounded-full bg-ink px-3 py-1 text-sm font-semibold text-white"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    Copied
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-ink-2">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener" className="link-slide font-medium">
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
