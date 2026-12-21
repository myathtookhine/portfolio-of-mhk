import { useEffect, useRef, useState, type PointerEvent } from 'react'
import portraitUrl from '../assets/portrait.webp'

const RAMP = ' .:-=+*#%@'
const COLS = 44

/**
 * Renders the pixel portrait as a crisp, theme-aware ASCII grid with:
 *  - a brief decode reveal on mount (matching the MHK wordmark scramble)
 *  - a gentle mouse-follow perspective tilt (±5°), no spinning
 * Respects prefers-reduced-motion.
 */
export default function AsciiPortrait({ className = '' }: { className?: string }) {
  const [finalLines, setFinalLines] = useState<string[] | null>(null)
  const [shownLines, setShownLines] = useState<string[] | null>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const frameRef = useRef(0)

  // Sample portrait.webp once on an offscreen canvas into ASCII rows.
  useEffect(() => {
    let cancelled = false
    const img = new Image()
    img.src = portraitUrl
    img.onload = () => {
      if (cancelled) return
      const aspect = img.naturalHeight / Math.max(1, img.naturalWidth)
      // Characters are roughly ~1.9x taller than wide, so compensate row count.
      const rows = Math.round(COLS * aspect * 0.56)
      const canvas = document.createElement('canvas')
      canvas.width = COLS
      canvas.height = rows
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) return
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, COLS, rows)
      ctx.drawImage(img, 0, 0, COLS, rows)
      const { data } = ctx.getImageData(0, 0, COLS, rows)

      const lines: string[] = []
      for (let y = 0; y < rows; y++) {
        let row = ''
        for (let x = 0; x < COLS; x++) {
          const idx = (y * COLS + x) * 4
          const lum = (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255
          // Keep the clean white backdrop blank so the silhouette reads sharply.
          if (lum > 0.92) {
            row += ' '
          } else {
            const norm = Math.min(1, Math.max(0, (0.92 - lum) / 0.92))
            row += RAMP[Math.round(norm * (RAMP.length - 1))]
          }
        }
        lines.push(row)
      }
      setFinalLines(lines)
    }
    return () => {
      cancelled = true
    }
  }, [])

  // Decode reveal once ASCII rows are ready.
  useEffect(() => {
    if (!finalLines) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setShownLines(finalLines)
      return
    }

    const glyphs = '.:-=+*#%@'
    const start = performance.now()
    const duration = 680

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const next = finalLines.map((line, y) => {
        let out = ''
        for (let x = 0; x < line.length; x++) {
          const ch = line[x]
          if (ch === ' ') {
            out += ' '
          } else {
            // Deterministic wave threshold per cell so it decodes smoothly top-left to bottom-right.
            const threshold = ((y / finalLines.length) * 0.65 + (x / line.length) * 0.35) * 0.9
            out += progress >= threshold ? ch : glyphs[(x * 7 + y * 13 + Math.floor(now / 55)) % glyphs.length]
          }
        }
        return out
      })
      setShownLines(next)
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick)
      } else {
        setShownLines(finalLines)
      }
    }

    frameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameRef.current)
  }, [finalLines])

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -py * 8, ry: px * 10 })
  }

  const onLeave = () => setTilt({ rx: 0, ry: 0 })

  const display = shownLines ?? finalLines

  return (
    <div
      className={`group relative [perspective:900px] ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      role="img"
      aria-label="ASCII portrait of Myat Htoo Khaing"
    >
      <div
        className="relative overflow-hidden border border-line bg-surface p-3 transition-[transform,border-color] duration-200 ease-out group-hover:border-accent sm:p-4"
        style={{
          transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="mb-2 flex items-center justify-between text-[10px] tracking-[0.12em] text-muted uppercase font-mono">
          <span>MHK.ASCII</span>
          <span className="text-accent">PORTRAIT</span>
        </div>
        <pre
          aria-hidden="true"
          className="select-none overflow-hidden text-center font-mono text-[6px] leading-[1.08] tracking-tight text-text transition-colors duration-300 group-hover:text-accent sm:text-[7px] lg:text-[6.5px] xl:text-[7.5px]"
        >
          {display ? display.join('\n') : '\n'.repeat(28)}
        </pre>
      </div>
    </div>
  )
}
