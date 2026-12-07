import { useCallback, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BagIcon, BookmarkIcon, ChevronDownIcon, PauseIcon, PlayIcon } from '../components/Icons'
import { Sheet } from '../components/Sheet'
import { REELS, type Product, type Reel } from '../data/reels'
import { formatKr } from '../lib/loyalty'
import { useSession } from '../lib/session'

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function Reels() {
  const { member, addToBasket, toggleSaveLook } = useSession()
  const feed = useRef<HTMLDivElement>(null)
  const [product, setProduct] = useState<Product | null>(null)
  const [look, setLook] = useState<Reel | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  // Opened from Profile > Saved looks: jump straight to that look.
  const [params] = useSearchParams()
  const startAt = params.get('look')
  useEffect(() => {
    const i = REELS.findIndex((r) => r.id === startAt)
    if (i > 0) feed.current?.children[i]?.scrollIntoView()
  }, [startAt])
  if (!member) return null

  const add = (ids: string[], label: string) => {
    addToBasket(ids)
    setProduct(null)
    setLook(null)
    setToast(label)
    setTimeout(() => setToast(null), 2200)
  }
  const next = (i: number) => feed.current?.children[i + 1]?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' })

  return (
    <div className="relative h-full bg-black">
      <div
        ref={feed}
        tabIndex={0}
        aria-label="Reels, scroll or swipe for the next look"
        className="h-full snap-y snap-mandatory overflow-y-auto overscroll-contain outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
      >
        {REELS.map((r, i) => (
          <ReelItem
            key={r.id}
            reel={r}
            index={i}
            saved={member.savedLooks.includes(r.id)}
            onSave={() => toggleSaveLook(r.id)}
            onShop={() => setLook(r)}
            onProduct={setProduct}
            onNext={i < REELS.length - 1 ? () => next(i) : undefined}
          />
        ))}
      </div>

      {/* Basket count, top right */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <h1 className="text-xl font-semibold text-white drop-shadow">Inspiration</h1>
        <p className="flex min-h-11 items-center gap-1.5 glass-dark rounded-full px-3 text-base font-semibold text-white" aria-live="polite">
          <BagIcon className="h-5 w-5" />
          <span>{member.basket.length}</span>
          <span className="sr-only">items in basket</span>
        </p>
      </div>

      {product && (
        <Sheet title={product.name} onClose={() => setProduct(null)}>
          <img src={product.image} alt="" className="mt-2 aspect-square w-full rounded-card object-cover" />
          <p className="mt-3 text-xl font-semibold text-ink-deep">{formatKr(product.price)}</p>
          <p className="text-xs text-ink-muted">Placeholder product and price</p>
          <button
            onClick={() => add([product.id], `${product.name} added to basket`)}
            className="mt-4 min-h-12 w-full rounded-full bg-brand text-base font-semibold text-white transition-opacity duration-150 active:opacity-80"
          >
            Add to basket
          </button>
        </Sheet>
      )}

      {look && (
        <Sheet title={`Shop the look: ${look.title}`} onClose={() => setLook(null)}>
          <ul className="mt-2 divide-y divide-hairline">
            {look.products.map((x) => (
              <li key={x.id} className="flex items-center gap-3 py-3">
                <img src={x.image} alt="" className="h-14 w-14 shrink-0 rounded-control object-cover" />
                <p className="flex-1 text-base font-semibold text-ink-deep">{x.name}</p>
                <p className="text-base text-ink-deep">{formatKr(x.price)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-baseline justify-between border-t border-hairline pt-3">
            <p className="text-base text-ink-deep">Whole look</p>
            <p className="text-xl font-semibold text-ink-deep">{formatKr(look.products.reduce((s, x) => s + x.price, 0))}</p>
          </div>
          <p className="text-xs text-ink-muted">Placeholder products and prices. Every 300 kr. at Level 1 counts towards a stamp.</p>
          <button
            onClick={() => add(look.products.map((x) => x.id), `${look.products.length} items added to basket`)}
            className="mt-4 min-h-12 w-full rounded-full bg-brand text-base font-semibold text-white transition-opacity duration-150 active:opacity-80"
          >
            Add all to basket
          </button>
        </Sheet>
      )}

      {toast && (
        <div role="status" className="absolute inset-x-6 top-16 z-40 rounded-control bg-ink-deep px-4 py-3 text-center text-base font-semibold text-white">
          {toast}
        </div>
      )}
    </div>
  )
}

type ItemProps = {
  reel: Reel
  index: number
  saved: boolean
  onSave: () => void
  onShop: () => void
  onProduct: (p: Product) => void
  onNext?: () => void
}

function ReelItem({ reel, index, saved, onSave, onShop, onProduct, onNext }: ItemProps) {
  const video = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  // Autoplay (muted) only when on screen, never with reduced motion; the viewer can always pause.
  const [userPaused, setUserPaused] = useState(reducedMotion)
  const playing = visible && !userPaused

  useEffect(() => {
    const el = video.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && e.intersectionRatio > 0.6), { threshold: [0, 0.6, 1] })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const el = video.current
    if (!el) return
    if (playing) el.play().catch(() => setUserPaused(true))
    else el.pause()
  }, [playing])

  const togglePlay = useCallback(() => setUserPaused((p) => !p), [])

  return (
    <section aria-label={`Look ${index + 1} of ${REELS.length}: ${reel.title}`} className="relative h-full snap-start snap-always overflow-hidden">
      <video
        ref={video}
        src={reel.video}
        poster={reel.poster}
        muted
        loop
        playsInline
        preload={index === 0 ? 'auto' : 'metadata'}
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
        onClick={togglePlay}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/50 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[26rem] bg-gradient-to-t from-black/75 via-black/40 to-transparent" />

      {/* Actions, right side */}
      <div className="absolute bottom-[17rem] right-3 flex flex-col items-center gap-4 text-white">
        <ActionButton label={saved ? 'Saved' : 'Save look'} pressed={saved} onClick={onSave}>
          <BookmarkIcon filled={saved} />
        </ActionButton>
        <ActionButton label="Shop the look" onClick={onShop}>
          <BagIcon />
        </ActionButton>
        <ActionButton label={playing ? 'Pause' : 'Play'} onClick={togglePlay}>
          {playing ? <PauseIcon /> : <PlayIcon />}
        </ActionButton>
        {onNext && (
          <ActionButton label="Next look" onClick={onNext}>
            <ChevronDownIcon />
          </ActionButton>
        )}
      </div>

      {/* Title and products */}
      <div className="absolute inset-x-0 bottom-0 px-4 pb-24 text-white">
        <h2 className="pr-16 font-semibold text-xl leading-[1.2] drop-shadow">{reel.title}</h2>
        <p className="mt-1 pr-16 text-sm text-white/90">{reel.caption}</p>
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" aria-label="Products in this video">
          {reel.products.map((p) => (
            <li key={p.id} className="shrink-0">
              <button
                onClick={() => onProduct(p)}
                className="flex w-[92px] flex-col overflow-hidden rounded-control bg-white text-left text-ink-deep transition-opacity duration-150 active:opacity-80"
              >
                <img src={p.image} alt="" className="h-[72px] w-full object-cover" loading="lazy" />
                <span className="px-2 pb-1.5 pt-1 text-xs font-semibold leading-[1.2]">{formatKr(p.price)}</span>
                <span className="sr-only">{p.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ActionButton({ label, pressed, onClick, children }: { label: string; pressed?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} aria-pressed={pressed} className="flex w-14 flex-col items-center gap-0.5 text-xs font-semibold [text-shadow:0_0_8px_rgb(0_0_0/0.9),0_1px_2px_rgb(0_0_0/0.9)]">
      <span className="flex h-11 w-11 items-center justify-center glass-dark rounded-full transition-colors duration-150 active:bg-black/50">{children}</span>
      {label}
    </button>
  )
}
