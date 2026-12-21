import { useState, type ReactNode } from 'react'

type ToolItem = {
  id: string
  name: string
  /** Percentage coordinates inside the stage (tuned so circles never collide). */
  x: number
  y: number
  size: 'lg' | 'md' | 'sm'
  anim: 'float-a' | 'float-b' | 'float-c'
  duration: number
  delay: number
  icon: ReactNode
}

const tools: ToolItem[] = [
  {
    id: 'figma',
    name: 'Figma',
    x: 48,
    y: 44,
    size: 'lg',
    anim: 'float-a',
    duration: 7.2,
    delay: 0,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" />
        <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" />
        <path d="M9 9h3v6H9a3 3 0 0 1 0-6Z" />
        <circle cx="15" cy="12" r="3" />
        <path d="M9 15h3v3a3 3 0 1 1-3-3Z" />
      </svg>
    ),
  },
  {
    id: 'claude',
    name: 'Claude Code',
    x: 20,
    y: 24,
    size: 'lg',
    anim: 'float-b',
    duration: 8.1,
    delay: -1.4,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
        <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'gemini',
    name: 'Gemini AI',
    x: 78,
    y: 23,
    size: 'lg',
    anim: 'float-c',
    duration: 7.6,
    delay: -2.8,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
        <path d="M12 2C12 7.52 16.48 12 22 12C16.48 12 12 16.48 12 22C12 16.48 7.52 12 2 12C7.52 12 12 7.52 12 2Z" />
      </svg>
    ),
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    x: 77,
    y: 66,
    size: 'md',
    anim: 'float-a',
    duration: 8.8,
    delay: -0.9,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3.5a4 4 0 0 1 3.7 2.5 4 4 0 0 1 4.1 5.4 4 4 0 0 1-1.9 5.5 4 4 0 0 1-5.9 3.6 4 4 0 0 1-5.9-3.6 4 4 0 0 1-1.9-5.5A4 4 0 0 1 8.3 6 4 4 0 0 1 12 3.5Z" />
        <polygon points="12,8.5 15,10.25 15,13.75 12,15.5 9,13.75 9,10.25" />
      </svg>
    ),
  },
  {
    id: 'framer',
    name: 'Framer',
    x: 20,
    y: 68,
    size: 'md',
    anim: 'float-c',
    duration: 7.9,
    delay: -3.2,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M5 2h14v6.67h-7L5 2Zm0 6.67h7l7 6.66H5V8.67Zm0 6.66h7V22l-7-6.67Z" />
      </svg>
    ),
  },
  {
    id: 'illustrator',
    name: 'Adobe Illustrator',
    x: 49,
    y: 14,
    size: 'md',
    anim: 'float-b',
    duration: 9.2,
    delay: -4.1,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill="currentColor"
          stroke="none"
          fontSize="10"
          fontWeight="700"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          Ai
        </text>
      </svg>
    ),
  },
  {
    id: 'xd',
    name: 'Adobe XD',
    x: 49,
    y: 78,
    size: 'sm',
    anim: 'float-a',
    duration: 8.5,
    delay: -2.1,
    icon: (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill="currentColor"
          stroke="none"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          Xd
        </text>
      </svg>
    ),
  },
  {
    id: 'github',
    name: 'GitHub',
    x: 86,
    y: 44,
    size: 'sm',
    anim: 'float-b',
    duration: 6.8,
    delay: -1.7,
    icon: (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
      </svg>
    ),
  },
  {
    id: 'git',
    name: 'Git',
    x: 13,
    y: 46,
    size: 'sm',
    anim: 'float-c',
    duration: 7.4,
    delay: -0.5,
    icon: (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4.5" y="4.5" width="15" height="15" rx="2" transform="rotate(45 12 12)" />
        <circle cx="12" cy="8.5" r="1.4" fill="currentColor" />
        <circle cx="12" cy="15.5" r="1.4" fill="currentColor" />
        <circle cx="15.2" cy="12" r="1.4" fill="currentColor" />
        <path d="M12 10v4.1M12 10l2.2 1.4" />
      </svg>
    ),
  },
]

const sizeClass: Record<ToolItem['size'], string> = {
  lg: 'h-15 w-15 sm:h-16 sm:w-16',
  md: 'h-13 w-13 sm:h-14 sm:w-14',
  sm: 'h-11 w-11 sm:h-12 sm:w-12',
}

/**
 * Editorial floating tool circles over a subtle dot-grid backdrop.
 * Monochrome by default; shifts to cobalt accent on hover/focus with tool name readout.
 */
export default function ToolsCloud({ className = '' }: { className?: string }) {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <div
      data-reveal
      className={`relative overflow-hidden border border-line bg-surface ${className}`}
      style={{
        backgroundImage: 'radial-gradient(var(--color-line) 1.2px, transparent 1.2px)',
        backgroundSize: '20px 20px',
      }}
    >
      {/* Floating stage */}
      <div className="relative h-[300px] w-full sm:h-[330px]" role="list" aria-label="Tools and AI stack">
        {tools.map((tool) => {
          const isActive = hovered === tool.id
          return (
            <div
              key={tool.id}
              role="listitem"
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${tool.x}%`, top: `${tool.y}%` }}
            >
              <button
                type="button"
                aria-label={tool.name}
                onMouseEnter={() => setHovered(tool.id)}
                onMouseLeave={() => setHovered((h) => (h === tool.id ? null : h))}
                onFocus={() => setHovered(tool.id)}
                onBlur={() => setHovered((h) => (h === tool.id ? null : h))}
                style={{
                  animation: `${tool.anim} ${tool.duration}s ease-in-out ${tool.delay}s infinite`,
                }}
                className={`group relative grid cursor-pointer place-items-center rounded-full border transition-[color,border-color,transform,background-color] duration-200 hover:[animation-play-state:paused] focus-visible:[animation-play-state:paused] ${
                  sizeClass[tool.size]
                } ${
                  isActive
                    ? 'scale-110 border-accent bg-bg text-accent'
                    : 'border-line bg-bg/95 text-text hover:border-accent hover:text-accent'
                }`}
              >
                {tool.icon}
              </button>
            </div>
          )
        })}
      </div>

      {/* Subtle footer readout */}
      <div className="flex items-center justify-between border-t border-line bg-bg/85 px-4 py-2.5 backdrop-blur-sm">
        <span className="label text-muted">Daily Stack</span>
        <span className={`label transition-colors ${hovered ? 'text-accent' : 'text-text'}`}>
          {hovered ? tools.find((t) => t.id === hovered)?.name : '9 Tools · Design & AI'}
        </span>
      </div>
    </div>
  )
}
