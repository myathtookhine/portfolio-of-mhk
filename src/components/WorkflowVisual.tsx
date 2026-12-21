import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { useLang, type Localized } from '../i18n'
import Icon, { type IconName } from './Icon'

type Step = {
  id: string
  icon: IconName
  label: Localized
  mode: 'human' | 'hybrid' | 'ai'
  note: Localized
}

const steps: Step[] = [
  {
    id: 'empathize',
    icon: 'users',
    label: { en: 'Empathize', my: 'နားလည်မှု', th: 'เข้าใจผู้ใช้' },
    mode: 'human',
    note: {
      en: 'Operations, edge cases & real user friction.',
      my: 'Operations နဲ့ တကယ့် user အခက်အခဲတွေကို နားလည်ခြင်း',
      th: 'เข้าใจงานจริง ปัญหา และกรณีพิเศษของผู้ใช้',
    },
  },
  {
    id: 'define',
    icon: 'target',
    label: { en: 'Define', my: 'သတ်မှတ်မှု', th: 'กำหนดโจทย์' },
    mode: 'human',
    note: {
      en: 'Clear flows, scope & constraints before pixels.',
      my: 'Pixel မဆွဲခင် Flow, Scope နဲ့ ကန့်သတ်ချက်တွေ ရှင်းရှင်းချခြင်း',
      th: 'วางโฟลว์ ขอบเขต และข้อจำกัดให้ชัดก่อนลงมือออกแบบ',
    },
  },
  {
    id: 'ideate',
    icon: 'spark',
    label: { en: 'Ideate', my: 'စိတ်ကူးဖန်တီး', th: 'ระดมไอเดีย' },
    mode: 'hybrid',
    note: {
      en: 'Human design judgment paired with AI exploration.',
      my: 'ကိုယ်ပိုင် ဒီဇိုင်းအမြင် + AI နဲ့ အိုင်ဒီယာမြန်မြန်ရှာခြင်း',
      th: 'ใช้มุมมองนักออกแบบคู่กับ AI เพื่อสำรวจแนวคิดได้เร็วขึ้น',
    },
  },
  {
    id: 'prototype',
    icon: 'layers',
    label: { en: 'Prototype', my: 'Prototype', th: 'ทำต้นแบบ' },
    mode: 'ai',
    note: {
      en: 'Working React prototypes built fast with AI agents.',
      my: 'AI agent တွေနဲ့ တကယ်သုံးလို့ရတဲ့ React prototype မြန်မြန်တည်ဆောက်ခြင်း',
      th: 'สร้าง React Prototype ที่กดใช้งานจริงได้เร็วด้วย AI Agent',
    },
  },
  {
    id: 'ship',
    icon: 'code',
    label: { en: 'Ship & Test', my: 'စမ်းသပ် & Ship', th: 'ทดสอบและส่งมอบ' },
    mode: 'hybrid',
    note: {
      en: 'Responsive code checked across real devices.',
      my: 'Device တိုင်းပေါ်မှာ Responsive code စစ်ဆေးပြီး လက်တွေ့ထုတ်ပေးခြင်း',
      th: 'ตรวจ Responsive Code บนอุปกรณ์จริงก่อนส่งมอบ',
    },
  },
]

const modeLabel: Record<Step['mode'], Localized> = {
  human: { en: 'Human judgment', my: 'Human judgment', th: 'การตัดสินใจของคน' },
  hybrid: { en: 'Human + AI', my: 'Human + AI', th: 'คน + AI' },
  ai: { en: 'AI-accelerated', my: 'AI-accelerated', th: 'เร่งสปีดด้วย AI' },
}

/** Interactive dot-grid canvas backdrop that ripples subtly toward the pointer. */
function DotGridCanvas({ pointer }: { pointer: { x: number; y: number; active: boolean } }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerRef = useRef(pointer)

  useEffect(() => {
    pointerRef.current = pointer
  }, [pointer])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const spacing = 22
    let width = 0
    let height = 0
    let frame = 0

    const readColors = () => {
      const style = getComputedStyle(document.documentElement)
      return {
        dot: style.getPropertyValue('--color-line').trim() || '#e1e1e3',
        accent: style.getPropertyValue('--color-accent').trim() || '#2750ce',
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      frame = 0
      const { dot, accent } = readColors()
      const p = pointerRef.current
      ctx.clearRect(0, 0, width, height)

      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          let r = 1.15
          let isLit = false
          if (p.active && !reduced) {
            const dx = x - p.x
            const dy = y - p.y
            const dist = Math.hypot(dx, dy)
            if (dist < 110) {
              const t = 1 - dist / 110
              r = 1.15 + t * 2.1
              isLit = t > 0.35
            }
          }
          ctx.beginPath()
          ctx.arc(x, y, r, 0, Math.PI * 2)
          ctx.fillStyle = isLit ? accent : dot
          ctx.globalAlpha = isLit ? 0.65 : 0.8
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    const ro = new ResizeObserver(() => {
      resize()
      schedule()
    })
    ro.observe(canvas)

    const themeObserver = new MutationObserver(schedule)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    resize()
    draw()

    // Redraw smoothly whenever pointer moves
    const interval = window.setInterval(() => {
      if (pointerRef.current.active) schedule()
    }, 32)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.clearInterval(interval)
      ro.disconnect()
      themeObserver.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}

export default function WorkflowVisual({ className = '' }: { className?: string }) {
  const { t } = useLang()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [pointer, setPointer] = useState({ x: 0, y: 0, active: false })

  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setActive((i) => (i + 1) % steps.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused])

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    setPointer({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true })
  }

  const onLeave = () => {
    setPointer((p) => ({ ...p, active: false }))
    setPaused(false)
  }

  const current = steps[active]

  return (
    <div
      data-reveal
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`relative overflow-hidden border border-line bg-surface p-5 sm:p-6 ${className}`}
    >
      <DotGridCanvas pointer={pointer} />

      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <span className="label text-muted">Design Thinking × AI</span>
          <span
            className={`label inline-flex items-center gap-1.5 border px-2 py-0.5 transition-colors ${
              current.mode === 'human'
                ? 'border-line bg-bg text-muted'
                : 'border-accent/40 bg-bg text-accent'
            }`}
          >
            {current.mode !== 'human' && <Icon name="spark" size={10} />}
            {t(modeLabel[current.mode])}
          </span>
        </div>

        {/* Interactive step list */}
        <ol className="relative space-y-2">
          {steps.map((step, i) => {
            const isCurrent = i === active
            const isPast = i < active
            return (
              <li key={step.id}>
                <button
                  type="button"
                  onMouseEnter={() => {
                    setPaused(true)
                    setActive(i)
                  }}
                  onFocus={() => {
                    setPaused(true)
                    setActive(i)
                  }}
                  onClick={() => {
                    setPaused(true)
                    setActive(i)
                  }}
                  className={`flex w-full cursor-pointer items-center gap-3 border px-3 py-2.5 text-left transition-all duration-200 ${
                    isCurrent
                      ? 'border-accent bg-bg text-text'
                      : 'border-transparent bg-bg/60 text-muted hover:border-line hover:bg-bg hover:text-text'
                  }`}
                >
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center border transition-colors ${
                      isCurrent
                        ? 'border-accent bg-primary text-on-primary'
                        : isPast
                          ? 'border-accent/40 text-accent'
                          : 'border-line text-muted'
                    }`}
                  >
                    <Icon name={step.icon} size={13} />
                  </span>
                  <span className="flex-1 text-sm font-medium">{t(step.label)}</span>
                  <span className="font-mono text-[10px] tracking-wider opacity-70">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>

        {/* Active step detail caption + progress bar */}
        <div className="border-t border-line bg-bg/80 pt-3 backdrop-blur-sm">
          <p className="min-h-[2.6rem] text-xs leading-relaxed text-muted">{t(current.note)}</p>
          <div className="mt-3 h-px w-full bg-line">
            <div
              className="h-px bg-accent transition-[width] duration-300"
              style={{ width: `${((active + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
