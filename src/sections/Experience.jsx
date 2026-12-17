import Reveal from '../components/Reveal'
import { experience } from '../data/content'

// One row per job, split by hairlines: dates on the left, the work on the right.
export default function Experience() {
  return (
    <section id="experience" className="wrap py-section">
      <h2 className="display text-[clamp(2.6rem,1rem+5vw,5.5rem)]">
        Where I’ve <span className="text-accent-deep">worked</span>
      </h2>

      <ol className="mt-14 border-b border-line">
        {experience.map((job, i) => {
          const current = job.to === null
          return (
            <li key={job.org} className="border-t border-line">
              <Reveal delay={i * 0.05} className="grid gap-5 py-10 md:grid-cols-[14rem_1fr] md:gap-10 md:py-12">
                <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-3">
                  <p className="mono text-ink-3">
                    {job.from} — {current ? 'Now' : job.to}
                  </p>
                  {current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-paper-2 px-2.5 py-0.5 text-xs font-semibold text-accent-ink">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                      Current
                    </span>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-4">
                    {job.logo && (
                      <img
                        src={job.logo}
                        alt={`${job.org} logo`}
                        className="h-12 w-12 shrink-0 object-contain md:h-14 md:w-14"
                        loading="lazy"
                      />
                    )}
                    <div>
                      <h3 className="display text-[clamp(1.5rem,1rem+1.5vw,2.25rem)]">{job.org}</h3>
                      <p className="mt-1.5 flex flex-wrap items-center gap-2 text-ink-2">
                        <span className="font-medium text-ink">{job.role}</span>
                        <span className="text-ink-3" aria-hidden="true">·</span>
                        <span>{job.category}</span>
                      </p>
                    </div>
                  </div>

                  <ul className="mt-6 grid max-w-3xl gap-2.5 text-ink-2">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span className="mt-[0.7em] h-[3px] w-3 shrink-0 rounded bg-accent" aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
