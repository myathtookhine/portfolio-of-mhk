import { useEffect, useState, type ReactNode } from 'react'
import { usePageView } from '../analytics'
import Button from '../components/Button'
import Icon from '../components/Icon'
import Tag from '../components/Tag'
import { profile } from '../data/profile'
import { useTheme } from '../theme'

const TITLE = `Design system — ${profile.name}`

/** Colour tokens from the @theme block in index.css, and what each one is for. */
const COLORS = [
  { token: 'bg', use: 'Page background' },
  { token: 'surface', use: 'Image frames and quiet panels' },
  { token: 'surface-2', use: 'A second, slightly stronger panel' },
  { token: 'line', use: 'Hairline rules and borders' },
  { token: 'text', use: 'Headings and main text' },
  { token: 'muted', use: 'Body copy, labels, captions' },
  { token: 'primary', use: 'Fills only: buttons and the contact square' },
  { token: 'accent', use: 'Blue text and the focus outline' },
]

const TYPE = [
  { name: 'Section title', className: 'font-display text-section', sample: 'Selected Work', note: 'Instrument Serif · 40–68 px' },
  { name: 'Item title', className: 'item-title text-2xl', sample: 'Axtra POS', note: 'Inter 600 · 24 px' },
  { name: 'Lead text', className: 'text-lg', sample: 'Complex needs, clear products.', note: 'Inter · 18 px' },
  { name: 'Body text', className: 'text-base', sample: 'Small enough to scan, large enough to read.', note: 'Inter · 16 px' },
  { name: 'Label', className: 'label', sample: 'Point of sale', note: 'Inter 500 · 11 px · uppercase' },
]

/** The spacing steps the layout actually uses, in pixels. */
const SPACING = [
  { px: 8, use: 'Between tags' },
  { px: 12, use: 'Between buttons' },
  { px: 24, use: 'Between cards' },
  { px: 32, use: 'Text to buttons' },
  { px: 56, use: 'Page margin on desktop' },
  { px: 80, use: 'Section padding on phones' },
  { px: 112, use: 'Section padding on desktop' },
]

/** Reads the live values, so this page can't drift from the stylesheet. */
function useTokenValues() {
  const { theme } = useTheme()
  const [values, setValues] = useState<Record<string, string>>({})
  useEffect(() => {
    // A frame later: ThemeProvider sets <html data-theme> in an effect of its own.
    const frame = requestAnimationFrame(() => {
      const style = getComputedStyle(document.documentElement)
      setValues(Object.fromEntries(COLORS.map((c) => [c.token, style.getPropertyValue(`--color-${c.token}`).trim()])))
    })
    return () => cancelAnimationFrame(frame)
  }, [theme])
  return values
}

function Block({ n, title, intro, children }: { n: number; title: string; intro?: string; children: ReactNode }) {
  const id = `ds-${n}`
  return (
    <section
      className="grid grid-cols-1 gap-4 border-t border-line pt-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10"
      aria-labelledby={id}
    >
      <p className="label pt-2 text-muted">{String(n).padStart(2, '0')}</p>
      <div>
        <h2 id={id} className="text-4xl text-text sm:text-5xl">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-2xl leading-7 text-muted">{intro}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}

/** One state of a component, with its name underneath. */
function State({ name, children }: { name: string; children: ReactNode }) {
  return (
    <li className="flex flex-col items-start gap-3">
      {children}
      <span className="label text-muted">{name}</span>
    </li>
  )
}

const btn = (variant: 'primary' | 'outline') => `btn btn-${variant}`
/** Static copies of the hover and focus looks, so they can be seen without a mouse or keyboard. */
const HOVER = { background: 'var(--color-text)', borderColor: 'var(--color-text)', color: 'var(--color-bg)' }
const FOCUS = { outline: '2px solid var(--color-accent)', outlineOffset: 3 }

export default function DesignSystem() {
  usePageView(TITLE)
  const values = useTokenValues()

  return (
    <article className="px-5 pt-28 pb-20 sm:px-8 lg:px-14 lg:pt-20">
      <title>{TITLE}</title>
      <div className="mx-auto max-w-6xl">
        <header>
          <p className="label text-muted">Documentation</p>
          <h1 className="mt-6 text-[clamp(2.75rem,6.5vw,5.5rem)] leading-[0.95] tracking-[-0.025em] text-text">
            Design system
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-muted md:text-xl md:leading-9">
            This is the design system of this portfolio site, not of a client or employer product. The values and
            components below are the live ones: switch the theme and the page updates.
          </p>
        </header>

        <div className="mt-16 space-y-16 md:space-y-20">
          <Block n={1} title="Colour" intro="Eight tokens cover both themes. Components use the token, never a fixed colour.">
            <ul className="grid grid-cols-1 gap-x-8 border-t border-line sm:grid-cols-2">
              {COLORS.map((c) => (
                <li key={c.token} className="flex items-center gap-4 border-b border-line py-4">
                  <span
                    aria-hidden="true"
                    className="h-12 w-12 shrink-0 border border-line"
                    style={{ background: `var(--color-${c.token})` }}
                  />
                  <span className="min-w-0">
                    <span className="block text-text">
                      {c.token} <span className="text-sm text-muted uppercase">{values[c.token]}</span>
                    </span>
                    <span className="block text-sm text-muted">{c.use}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Block>

          <Block n={2} title="Type" intro="A large serif for page and section titles, a bold sans for item titles, and a lighter grey for content, so each level is easy to tell apart. Burmese and Thai have their own typefaces and taller lines.">
            <ul className="border-t border-line">
              {TYPE.map((s) => (
                <li
                  key={s.name}
                  className="grid grid-cols-1 items-baseline gap-2 border-b border-line py-5 sm:grid-cols-[minmax(0,1fr)_220px] sm:gap-6"
                >
                  <span className={`${s.className} text-text`}>{s.sample}</span>
                  <span className="text-sm text-muted">
                    {s.name}
                    <br />
                    {s.note}
                  </span>
                </li>
              ))}
            </ul>
          </Block>

          <Block n={3} title="Spacing" intro="Steps of 4 pixels. These are the ones the layout uses most.">
            <ul className="space-y-3">
              {SPACING.map((s) => (
                <li key={s.px} className="grid grid-cols-[112px_minmax(0,1fr)] items-center gap-6">
                  <span aria-hidden="true" className="block h-4 bg-primary" style={{ width: s.px }} />
                  <span className="text-sm text-muted">
                    <span className="text-text">{s.px} px</span> · {s.use}
                  </span>
                </li>
              ))}
            </ul>
          </Block>

          <Block n={4} title="Components" intro="The hover and focus examples are fixed in place, so every state can be compared side by side.">
            <h3 className="label font-label text-text">Primary button</h3>
            <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-6">
              <State name="Default">
                <Button>Explore</Button>
              </State>
              <State name="Hover">
                <span className={btn('primary')} style={HOVER}>Explore</span>
              </State>
              <State name="Focus">
                <span className={btn('primary')} style={FOCUS}>Explore</span>
              </State>
            </ul>

            <h3 className="label mt-12 font-label text-text">Outline button</h3>
            <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-6">
              <State name="Default">
                <Button variant="outline">
                  Download <Icon name="download" size={14} />
                </Button>
              </State>
              <State name="Hover">
                <span className={btn('outline')} style={HOVER}>
                  Download <Icon name="download" size={14} />
                </span>
              </State>
              <State name="Focus">
                <span className={btn('outline')} style={FOCUS}>
                  Download <Icon name="download" size={14} />
                </span>
              </State>
            </ul>

            <h3 className="label mt-12 font-label text-text">Chip and tag</h3>
            <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-6">
              <State name="Chip">
                <span className="chip label">EN</span>
              </State>
              <State name="Chip, selected">
                <span className="chip chip-active label">EN</span>
              </State>
              <State name="Tag">
                <Tag>Web</Tag>
              </State>
              <State name="Tag, primary">
                <Tag tone="primary">Web</Tag>
              </State>
            </ul>
          </Block>

          <Block n={5} title="Guideline: one blue button" intro="Blue marks the one thing to do next. When two actions sit together, only the main one is filled.">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <figure>
                <div className="flex min-h-36 flex-wrap items-center justify-center gap-3 border border-line p-6">
                  <span className={btn('primary')}>Explore</span>
                  <span className={btn('outline')}>Download</span>
                </div>
                <figcaption className="mt-3 text-sm leading-6 text-muted">
                  <strong className="font-medium text-text">Do:</strong> fill the main action and outline the second one.
                </figcaption>
              </figure>
              <figure>
                <div className="flex min-h-36 flex-wrap items-center justify-center gap-3 border border-line p-6">
                  <span className={btn('primary')}>Explore</span>
                  <span className={btn('primary')}>Download</span>
                </div>
                <figcaption className="mt-3 text-sm leading-6 text-muted">
                  <strong className="font-medium text-text">Don’t:</strong> fill both. Nothing tells the reader where to start.
                </figcaption>
              </figure>
            </div>
            <p className="mt-8 max-w-2xl leading-7 text-muted">
              Why there are two blues: the brand blue stays the same in both themes, but as small text on the dark
              background it is too hard to read. Text and focus outlines use the accent token, which gets lighter in
              the dark theme.
            </p>
          </Block>
        </div>
      </div>
    </article>
  )
}
