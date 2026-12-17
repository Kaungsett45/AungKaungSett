import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line text-ink-3">
      <div className="wrap mono flex items-center justify-between gap-4 py-5">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#top" className="text-accent-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
