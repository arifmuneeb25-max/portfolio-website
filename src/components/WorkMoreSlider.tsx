import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { VideoItem } from '../data/workData'

/** Shared tile height for every film in the slider; widths follow each ratio. */
const TILE_HEIGHT = 'clamp(210px, 26vw, 300px)'

/**
 * "More" slider at the end of a Work section: the extra films for that section
 * (`secondWorkVideos` in data/workData.ts) in one sideways row. 16:9 and 9:16
 * films share one height, so a wide film is simply a wider tile. On phones the
 * row runs to the screen edge so the next film peeks in; from 768px it is
 * clipped at the content column, in line with the grid above. Phones swipe; from
 * 640px there are previous / next arrows. This replaced a separate "See more" page
 * that visitors rarely opened.
 */
export default function WorkMoreSlider({
  id,
  label,
  items,
  renderTile,
  tileHeight = TILE_HEIGHT,
}: {
  /** Anchor id (e.g. "more-commercials"). */
  id: string
  label: string
  items: VideoItem[]
  renderTile: (item: VideoItem, index: number) => ReactNode
  /** Tile height (CSS length). Reel sliders use a taller one to match the reel grid. */
  tileHeight?: string
}) {
  const rowRef = useRef<HTMLDivElement>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const update = useCallback(() => {
    const el = rowRef.current
    if (!el) return
    setAtStart(el.scrollLeft < 8)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8)
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const go = (dir: number) => {
    const el = rowRef.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  const arrow =
    'flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 disabled:opacity-30'

  return (
    <div id={id} className="mt-6 scroll-mt-36 sm:mt-8 md:scroll-mt-24">
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
          {label} <span className="text-muted">· {String(items.length).padStart(2, '0')}</span>
        </p>
        <div className="hidden gap-2 sm:flex">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={atStart}
            aria-label={`Previous ${label.toLowerCase()}`}
            className={`${arrow} border-white/20 text-heading hover:border-gold/60`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={atEnd}
            aria-label={`Next ${label.toLowerCase()}`}
            className={`${arrow} border-gold/60 text-gold hover:bg-gold/10`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={rowRef}
        onScroll={update}
        className="-mr-5 flex snap-x snap-mandatory items-start gap-3 overflow-x-auto pr-5 [scrollbar-width:none] sm:-mr-6 sm:gap-5 sm:pr-6 md:mr-0 md:pr-0 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((v, i) => {
          const [w, h] = v.ratio.split('/').map(Number)
          return (
            <div
              key={v.videoId}
              className="shrink-0 snap-start"
              style={{ width: `calc(${tileHeight} * ${w} / ${h})` } as CSSProperties}
            >
              {renderTile(v, i)}
            </div>
          )
        })}
      </div>
    </div>
  )
}
