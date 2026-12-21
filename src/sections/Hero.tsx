import { trackEvent } from '../analytics'
import AsciiPortrait from '../components/AsciiPortrait'
import AvailabilityBadge from '../components/AvailabilityBadge'
import Button from '../components/Button'
import Icon from '../components/Icon'
import { profile } from '../data/profile'
import { ui } from '../data/ui'
import { useLang } from '../i18n'

export default function Hero() {
  const { t } = useLang()

  return (
    <section className="border-b border-line px-5 pt-24 pb-14 sm:px-8 lg:px-14 lg:pt-28 lg:pb-16" aria-labelledby="hero-title">
      {/* A size container, so the name can scale to the column's width and stay on one line. */}
      <div className="@container mx-auto max-w-6xl">
        <AvailabilityBadge className="mb-8" />

        <p data-reveal className="label flex flex-wrap justify-between gap-x-6 gap-y-2 text-muted">
          <span>{profile.title}</span>
          <span>
            {t(profile.location.city)} · {profile.location.timezone}
          </span>
        </p>
        <h1 id="hero-title" data-reveal className="hero-name mt-6 whitespace-nowrap text-text">
          {profile.firstName} <span className="text-accent italic">{profile.lastName}</span>
        </h1>

        <div className="mt-8 grid grid-cols-1 items-end gap-10 lg:grid-cols-[minmax(0,1fr)_270px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_310px]">
          <div>
            <p data-reveal className="max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              {t(profile.valueProp)}
            </p>

            <div data-reveal className="mt-10 flex flex-wrap gap-3">
              <Button
                href="#projects"
                onClick={() => trackEvent('nav_click', { section: 'projects', placement: 'hero_cta' })}
              >
                {t(ui.hero.explore)} <Icon name="arrowDown" size={14} />
              </Button>
              <Button
                href={profile.resumeUrl}
                variant="outline"
                download
                onClick={() => trackEvent('cv_download', { placement: 'hero' })}
              >
                {t(ui.hero.downloadResume)} <Icon name="download" size={14} />
              </Button>
            </div>
          </div>

          <AsciiPortrait className="mx-auto w-full max-w-[260px] lg:mx-0 lg:max-w-none" />
        </div>

        {/* Key numbers, set out like a data table */}
        <dl data-reveal className="mt-16 grid grid-cols-1 border-t border-line sm:grid-cols-3">
          {profile.stats.map((s, i) => (
            <div
              key={s.value}
              className={`flex items-baseline gap-5 border-b border-line py-5 sm:block sm:border-b-0 sm:py-6 ${
                i > 0 ? 'sm:border-l sm:pl-6' : ''
              }`}
            >
              <dt className="sr-only">
                {s.value} {t(s.unit)} — {t(s.label)}
              </dt>
              <dd className="w-20 shrink-0 font-display text-5xl leading-none text-text sm:w-auto sm:text-6xl">
                {s.value}
              </dd>
              <dd className="sm:mt-3">
                <span className="label block text-text">{t(s.unit)}</span>
                <span className="mt-1 block text-xs leading-relaxed text-muted">{t(s.label)}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
