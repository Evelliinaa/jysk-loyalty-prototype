import { useEffect, useRef, useState } from 'react'
import { CheckIcon } from '../components/CheckIcon'
import { ChevronRightIcon, PauseIcon, PlayIcon } from '../components/Icons'
import { Sheet } from '../components/Sheet'
import { BackButton } from '../components/BackButton'
import { useNavigate } from 'react-router-dom'
import { ATELIER, type AtelierProduct } from '../data/home'
import { formatKr } from '../lib/loyalty'
import { useSession } from '../lib/session'

function ProductImage({ p, className }: { p: AtelierProduct; className: string }) {
  return p.image ? (
    <img src={p.image} alt="" className={className + ' object-cover'} />
  ) : (
    <div className={className + ' flex items-center justify-center bg-sand text-center text-xs leading-[1.2] text-ink-muted'}>Photo<br />coming</div>
  )
}

export function Atelier() {
  const { member, toggleReserveMug } = useSession()
  const [open, setOpen] = useState<AtelierProduct | null>(null)
  const navigate = useNavigate()
  if (!member) return null
  const isReserved = (id: string) => member.reservedMugs.includes(id)

  return (
    <div className="pb-4">
      {/* Full-bleed film from the very top, behind the JYSK+ bar; the back arrow floats on it */}
      <div className="relative -mt-[calc(max(0.25rem,env(safe-area-inset-top))+2.75rem)]">
        <HeroVideo />
        <div className="absolute left-5 top-[calc(max(0.25rem,env(safe-area-inset-top))+2.75rem)]">
          <BackButton label="Back to home" onClick={() => navigate('/')} className="bg-white/75 backdrop-blur-md" />
        </div>
      </div>

      <div className="relative -mt-6 px-5">
        <h1 className="text-3xl leading-[1.2] text-ink-deep">{ATELIER.artist}</h1>
        <p className="mt-2 text-base leading-normal text-ink-deep">{ATELIER.tagline}</p>
      </div>

      {/* The collection: one row per piece, tap for details and Reserve */}
      <section aria-labelledby="collection-heading" className="px-5 pt-8">
        <h2 id="collection-heading" className="font-semibold text-xl text-ink-deep">The collection</h2>
        <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
          {ATELIER.products.map((p) => (
            <li key={p.id}>
              <button onClick={() => setOpen(p)} className="flex w-full items-center gap-4 py-3 text-left transition-colors duration-150 active:bg-sand">
                <ProductImage p={p} className="h-20 w-20 shrink-0 rounded-[14px]" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-ink-deep">{p.name}</span>
                  <span className="mt-0.5 block text-sm text-ink-muted">{formatKr(p.price)}</span>
                  {isReserved(p.id) && (
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-brand"><CheckIcon /> Reserved</span>
                  )}
                </span>
                <ChevronRightIcon className="h-5 w-5 shrink-0 text-ink-muted" />
              </button>
            </li>
          ))}
        </ul>
        <p className="pt-3 text-xs text-ink-muted">Limited edition. Members can reserve before the public launch and pick up in store, with no payment until then.</p>
      </section>

      {/* Meet the artist */}
      <section aria-labelledby="artist-heading" className="px-5 pt-10">
        <p className="text-xs font-semibold uppercase text-ink-muted">Meet the artist</p>
        <h2 id="artist-heading" className="mt-1 font-semibold text-xl text-ink-deep">{ATELIER.artist}</h2>
        <img src={ATELIER.portrait} alt={`${ATELIER.artist} in her ceramics workshop`} className="mt-4 aspect-[4/3] w-full rounded-card object-cover" />
        <p className="mt-2 text-xs text-ink-muted">{ATELIER.studio}</p>
        <p className="mt-4 text-sm leading-relaxed text-ink-deep">{ATELIER.story}</p>
      </section>

      {open && (
        <Sheet title={open.name} onClose={() => setOpen(null)}>
          <ProductImage p={open} className="mt-2 aspect-square w-full rounded-card" />
          <p className="mt-4 text-3xl font-semibold text-ink-deep">{formatKr(open.price)}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{open.description}</p>
          <button
            onClick={() => toggleReserveMug(open.id)}
            aria-pressed={isReserved(open.id)}
            className={
              'mt-5 inline-flex min-h-12 w-full items-center justify-center gap-1.5 rounded-full text-sm font-semibold transition-opacity duration-150 active:opacity-80 ' +
              (isReserved(open.id) ? 'border border-ink-deep/20 bg-white text-ink-deep' : 'bg-brand text-white')
            }
          >
            {isReserved(open.id) && <CheckIcon />}
            {isReserved(open.id) ? 'Reserved' : 'Reserve'}
          </button>
        </Sheet>
      )}
    </div>
  )
}

/** evelian's Atelier film: muted, looping, plays inline on iPhone. Pause button for anyone who wants it still. */
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const [playing, setPlaying] = useState(!reduced)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (playing) v.play().catch(() => setPlaying(false))
    else v.pause()
  }, [playing])
  return (
    <div className="relative overflow-hidden bg-sand">
      <video
        ref={ref}
        src="./video/atelier.mp4"
        poster="./video/atelier.jpg"
        muted
        loop
        playsInline
        autoPlay={!reduced}
        preload="auto"
        aria-label="Film: Ninna Gøtzsche and her ceramics for JYSK Atelier"
        className="h-[460px] w-full object-cover"
      />
      {/* Fade to the white page right before the title */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent via-white/70 to-white" aria-hidden="true" />
      <button
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? 'Pause film' : 'Play film'}
        className="absolute bottom-20 right-3 flex h-11 w-11 items-center justify-center"
      >
        <span className="glass-dark flex h-8 w-8 items-center justify-center rounded-full text-white">
          {playing ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="h-4 w-4" />}
        </span>
      </button>
    </div>
  )
}
