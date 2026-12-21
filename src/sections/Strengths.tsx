import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import SectionTitle from '../components/SectionTitle'
import Tag from '../components/Tag'
import { profile } from '../data/profile'
import { ui } from '../data/ui'
import { useLang } from '../i18n'

export default function Strengths() {
  const { t } = useLang()
  return (
    <section id="strengths" className="border-b border-line bg-surface px-5 py-20 sm:px-8 md:py-28 lg:px-14">
      <div className="mx-auto max-w-6xl">
        <SectionTitle index="03" title={t(ui.sections.strengths)} kicker="Approach" />

        <ol className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
          {profile.strengths.map((s, i) => (
            <li
              key={s.title.en}
              data-reveal
              className="flex flex-col bg-bg p-7 transition-colors hover:bg-surface sm:p-9"
            >
              <span className="font-display text-4xl leading-none text-accent">0{i + 1}</span>
              <h3 className="mt-6 text-2xl text-text">{t(s.title)}</h3>
              <p className="mt-4 flex-1 leading-7 text-muted">{t(s.text)}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
                <span className="label mr-1 text-muted">{t(ui.strengths.proof)}</span>
                {s.proof.map((p) =>
                  p.to ? (
                    <Link
                      key={p.label}
                      to={p.to}
                      className="label inline-flex items-center gap-1.5 border border-line px-2.5 py-1 text-text transition-colors hover:border-accent hover:text-accent"
                    >
                      {p.label} <Icon name="arrowRight" size={11} />
                    </Link>
                  ) : (
                    <Tag key={p.label}>{p.label}</Tag>
                  ),
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
