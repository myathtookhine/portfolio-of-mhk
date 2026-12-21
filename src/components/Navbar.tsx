import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { trackEvent } from '../analytics'
import { profile } from '../data/profile'
import { ui } from '../data/ui'
import { useLang } from '../i18n'
import AvailabilityBadge from './AvailabilityBadge'
import Icon from './Icon'
import LanguageToggle from './LanguageToggle'
import ScrambleText from './ScrambleText'
import ThemeToggle from './ThemeToggle'

const desktopNavItems = [
  { id: 'projects', label: ui.nav.projects },
  { id: 'about', label: ui.nav.about },
  { id: 'experience', label: ui.nav.experience },
  { id: 'contact', label: ui.nav.contact },
]

const mobileNavItems = [
  { id: 'projects', label: ui.nav.projects },
  { id: 'about', label: ui.nav.about },
  { id: 'strengths', label: ui.nav.strengths },
  { id: 'experience', label: ui.nav.experience },
  { id: 'skills', label: ui.nav.skills },
  { id: 'contact', label: ui.nav.contact },
]

/** Tracks active section (home page) and overall document scroll progress (0–1). */
function useNavScroll(isHome: boolean) {
  const [state, setState] = useState({ active: '', pageProgress: 0 })

  useEffect(() => {
    const seen = new Set<string>()
    let frame = 0

    const measure = () => {
      frame = 0
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const pageProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll))

      let active = ''
      if (isHome) {
        const mid = window.innerHeight * 0.45
        for (const { id } of mobileNavItems) {
          const el = document.getElementById(id)
          if (!el) continue
          const { top, height } = el.getBoundingClientRect()
          if (top <= mid && top + height > mid) active = id
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
          active = mobileNavItems[mobileNavItems.length - 1].id
        }
        if (active && !seen.has(active)) {
          seen.add(active)
          trackEvent('section_view', { section: active })
        }
      }

      setState((s) =>
        s.active === active && Math.abs(s.pageProgress - pageProgress) < 0.002 ? s : { active, pageProgress },
      )
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [isHome])

  return state
}

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className="-my-1 block py-1" aria-label={`${profile.name}, home`}>
      <ScrambleText
        text="MHK"
        className="block font-label text-[20px] leading-none font-semibold text-text hover:text-accent"
      />
    </Link>
  )
}

export default function Navbar() {
  const { t } = useLang()
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [open, setOpen] = useState(false)
  const { active, pageProgress } = useNavScroll(isHome)
  const [pastFirstScreen, setPastFirstScreen] = useState(false)

  useEffect(() => {
    const onScroll = () => setPastFirstScreen(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      {/* Unified slim sticky top bar across desktop and mobile */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 max-[359px]:gap-2 max-[359px]:px-3 sm:px-8 lg:px-14">
          <Wordmark onClick={close} />

          {/* Desktop primary nav — concise, scannable, full focus stays on content */}
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {desktopNavItems.map(({ id, label }) => {
              const current = isHome
                ? active === id || (id === 'projects' && active === 'strengths')
                : pathname.startsWith('/projects') && id === 'projects'
              return (
                <Link
                  key={id}
                  to={{ pathname: '/', hash: id }}
                  aria-current={current ? 'location' : undefined}
                  onClick={() => trackEvent('nav_click', { section: id, placement: 'desktop' })}
                  className={`label relative py-1 transition-colors hover:text-text ${
                    current ? 'text-text' : 'text-muted'
                  }`}
                >
                  {t(label)}
                  {current && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                    />
                  )}
                </Link>
              )
            })}
            <Link
              to="/design-system"
              aria-current={pathname === '/design-system' ? 'page' : undefined}
              className={`label relative py-1 transition-colors hover:text-text ${
                pathname === '/design-system' ? 'text-text' : 'text-muted'
              }`}
            >
              System
              {pathname === '/design-system' && (
                <span aria-hidden="true" className="absolute inset-x-0 -bottom-0.5 h-px bg-accent" />
              )}
            </Link>
          </nav>

          {/* Right utilities */}
          <div className="flex items-center gap-2">
            <a
              href={profile.resumeUrl}
              download
              onClick={() => trackEvent('cv_download', { placement: 'nav' })}
              className="chip label hidden lg:inline-flex"
            >
              {t(ui.hero.resume)} <Icon name="download" size={12} />
            </a>
            <ThemeToggle />
            <LanguageToggle />
            <button
              type="button"
              className="chip w-8 cursor-pointer px-0 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <Icon name={open ? 'close' : 'menu'} size={14} />
            </button>
          </div>
        </div>

        {/* Hairline scroll progress indicator along bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left bg-accent transition-transform duration-75"
          style={{ transform: `scaleX(${pageProgress})` }}
        />

        {/* Mobile full-screen navigation drawer */}
        {open && (
          <nav
            id="mobile-menu"
            aria-label="Main"
            className="flex h-[calc(100svh-4rem)] flex-col overflow-y-auto bg-bg px-5 pt-8 pb-10 sm:px-8 lg:hidden"
          >
            <ul className="border-t border-line">
              {mobileNavItems.map(({ id, label }, i) => {
                const current = isHome && active === id
                return (
                  <li key={id} className="border-b border-line">
                    <Link
                      to={{ pathname: '/', hash: id }}
                      aria-current={current ? 'location' : undefined}
                      onClick={() => {
                        trackEvent('nav_click', { section: id, placement: 'mobile' })
                        close()
                      }}
                      className={`label flex items-baseline gap-5 py-4 text-[13px] transition-colors hover:text-text ${
                        current ? 'text-text' : 'text-muted'
                      }`}
                    >
                      <span className="w-5 shrink-0 text-muted">{String(i + 1).padStart(2, '0')}</span>
                      {t(label)}
                    </Link>
                  </li>
                )
              })}
              <li className="border-b border-line">
                <Link
                  to="/design-system"
                  onClick={close}
                  className={`label flex items-baseline gap-5 py-4 text-[13px] transition-colors hover:text-text ${
                    pathname === '/design-system' ? 'text-text' : 'text-muted'
                  }`}
                >
                  <span className="w-5 shrink-0 text-muted">07</span>
                  Design System
                </Link>
              </li>
            </ul>

            <div className="mt-auto space-y-5 pt-10">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={profile.resumeUrl}
                  download
                  onClick={() => {
                    trackEvent('cv_download', { placement: 'nav' })
                    close()
                  }}
                  className="chip label"
                >
                  {t(ui.hero.resume)} <Icon name="download" size={12} />
                </a>
              </div>
              <AvailabilityBadge />
              <a
                href={`mailto:${profile.contact.email}`}
                className="block text-sm break-all text-muted hover:text-text"
                onClick={() => trackEvent('contact_click', { channel: 'email', placement: 'nav' })}
              >
                {profile.contact.email}
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Floating contact button once scrolled past the first screen */}
      {pastFirstScreen && active !== 'contact' && !open && (
        <Link
          to={{ pathname: '/', hash: 'contact' }}
          aria-label={t(ui.sections.contact)}
          title={t(ui.sections.contact)}
          onClick={() => trackEvent('nav_click', { section: 'contact', placement: 'floating_cta' })}
          className="group fixed right-4 bottom-4 z-40 grid h-12 w-12 animate-pop place-items-center bg-primary text-on-primary transition-colors hover:bg-text hover:text-bg lg:right-6 lg:bottom-6"
        >
          <Icon name="mail" size={18} className="transition-transform group-hover:scale-105" />
        </Link>
      )}
    </>
  )
}
