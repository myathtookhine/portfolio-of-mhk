import SectionTitle from '../components/SectionTitle'
import { experience } from '../data/experience'
import { ui } from '../data/ui'
import { useLang } from '../i18n'

export default function Experience() {
  const { t } = useLang()
  return (
    <section id="experience" className="border-b border-line px-5 py-20 sm:px-8 md:py-28 lg:px-14">
      <div className="mx-auto max-w-6xl">
        <SectionTitle index="04" title={t(ui.sections.experience)} kicker="Career" />

        <ol className="relative space-y-10 border-l border-line pl-6 sm:pl-10">
          {experience.map((job, i) => (
            <li key={job.role} data-reveal className="relative">
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute top-2 -left-[29px] h-2.5 w-2.5 border sm:-left-[45px] ${
                  i === 0 ? 'border-accent bg-accent' : 'border-line bg-bg'
                }`}
              />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-[200px_minmax(0,1fr)] md:gap-8">
                <div>
                  <p className={`label ${i === 0 ? 'text-accent' : 'text-text'}`}>{job.period}</p>
                  <p className="label mt-2 text-muted">{job.company}</p>
                </div>
                <div>
                  <h3 className="text-2xl text-text">{job.role}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-4 text-muted">
                        <span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-muted" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
