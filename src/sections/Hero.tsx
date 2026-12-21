import { trackEvent } from '../analytics'
import AvailabilityBadge from '../components/AvailabilityBadge'
import Button from '../components/Button'
import Icon from '../components/Icon'
import { profile } from '../data/profile'
import { ui } from '../data/ui'
import { useLang } from '../i18n'

export default function Hero() {
  const { t } = useLang()

  return (
    <section
      className="border-b border-line px-5 pt-24 pb-14 sm:px-8 lg:px-14 lg:pt-28 lg:pb-16"
      aria-labelledby="hero-title"
    >
      <div className="mx-auto max-w-6xl">
        <AvailabilityBadge className="mb-8" />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div>
            <h1
              id="hero-title"
              data-reveal
              className="font-display text-[clamp(3rem,6vw,5.25rem)] leading-[1] tracking-[-0.025em] text-text"
            >
              {profile.firstName} <span className="text-accent italic">{profile.lastName}</span>
            </h1>

            <p data-reveal className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              {t(profile.valueProp)}
            </p>

            <div data-reveal className="mt-9 flex flex-wrap gap-3">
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

          {/* Key numbers, stacked beside the hero copy on desktop */}
          <dl data-reveal className="grid grid-cols-1 border-t border-line sm:grid-cols-3 lg:grid-cols-1 lg:border-t-0 lg:border-l lg:pl-10">
            {profile.stats.map((s, i) => (
              <div
                key={s.value}
                className={`flex items-baseline gap-5 border-b border-line py-5 sm:block sm:border-b-0 sm:py-5 lg:flex lg:items-baseline lg:gap-6 lg:border-b lg:py-6 lg:first:pt-1 lg:last:border-b-0 lg:last:pb-1 ${
                  i > 0 ? 'sm:border-l sm:pl-6 lg:border-l-0 lg:pl-0' : ''
                }`}
              >
                <dt className="sr-only">
                  {s.value} {t(s.unit)} — {t(s.label)}
                </dt>
                <dd className="w-20 shrink-0 font-display text-5xl leading-none text-text sm:w-auto lg:w-24 lg:text-6xl">
                  {s.value}
                </dd>
                <dd className="sm:mt-3 lg:mt-0">
                  <span className="label block text-text">{t(s.unit)}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted">{t(s.label)}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
