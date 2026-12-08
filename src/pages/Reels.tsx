import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { BagIcon, BookmarkIcon, CloseIcon, ChevronRightIcon } from '../components/Icons'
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
  // Items the member took out of the look before adding it ("Shop all" adds the rest).
  const [removed, setRemoved] = useState<string[]>([])
  // A product opened from the look returns to the look when closed.
  const [fromLook, setFromLook] = useState<Reel | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  // Opened from Profile > Saved looks: jump straight to that look.
  const [params] = useSearchParams()
  const startAt = params.get('look')
  useEffect(() => {
    const i = REELS.findIndex((r) => r.id === startAt)
    if (i > 0) feed.current?.children[i]?.scrollIntoView()
  }, [startAt])
  if (!member) return null

  const openLook = (r: Reel) => { setRemoved([]); setLook(r) }
  const openProductFromLook = (x: Product) => { setFromLook(look); setLook(null); setProduct(x) }
  const closeProduct = () => {
    setProduct(null)
    if (fromLook) { setLook(fromLook); setFromLook(null) }
  }
  const add = (ids: string[], label: string) => {
    addToBasket(ids)
    setProduct(null)
    setLook(null)
    setFromLook(null)
    setToast(label)
    setTimeout(() => setToast(null), 4000)
  }

  return (
    <div className="absolute inset-0 bg-black">
      <div
        ref={feed}
        tabIndex={0}
        aria-label="Reels, scroll or swipe for the next look"
        className="absolute inset-0 snap-y snap-mandatory overflow-y-auto overscroll-contain outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
      >
        {REELS.map((r, i) => (
          <ReelItem
            key={r.id}
            reel={r}
            index={i}
            saved={member.savedLooks.includes(r.id)}
            onSave={() => toggleSaveLook(r.id)}
            onShop={() => openLook(r)}
            onProduct={setProduct}
          />
        ))}
      </div>

      {/* Title, top left (actions are per look, top right) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center px-4 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <h1 className="text-xl font-semibold text-white drop-shadow">Inspiration</h1>
        <p className="sr-only" aria-live="polite">{member.basket.length} items in basket</p>
      </div>

      {product && (
        <Sheet title={product.name} onClose={closeProduct}>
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

      {look && (() => {
        const items = look.products.filter((x) => !removed.includes(x.id))
        return (
        <Sheet title="Shop the look" onClose={() => setLook(null)}>
          <p className="text-sm text-ink-muted">{look.title}. Tap an item to see it, or remove what you don't need.</p>
          <ul className="mt-2 divide-y divide-hairline">
            {items.map((x) => (
              <li key={x.id} className="flex items-center gap-1">
                <button onClick={() => openProductFromLook(x)} className="flex min-h-[72px] flex-1 items-center gap-3 py-2 text-left active:opacity-80">
                  <img src={x.image} alt="" className="h-14 w-14 shrink-0 rounded-control object-cover" />
                  <span className="flex-1 text-sm text-ink-deep">{x.name}</span>
                  <span className="text-sm font-semibold text-ink-deep">{formatKr(x.price)}</span>
                  <ChevronRightIcon className="h-4 w-4 text-ink-muted" />
                </button>
                <button onClick={() => setRemoved((r) => [...r, x.id])} aria-label={`Remove ${x.name} from the look`} className="-mr-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-control text-ink-muted active:bg-ink-deep/5">
                  <CloseIcon className="h-5 w-5" />
                </button>
              </li>
            ))}
          </ul>
          {removed.length > 0 && (
            <button onClick={() => setRemoved([])} className="min-h-11 text-sm font-semibold text-brand">Show all {look.products.length} items again</button>
          )}
          <div className="mt-2 flex items-baseline justify-between border-t border-hairline pt-3">
            <p className="text-base text-ink-deep">{items.length === look.products.length ? 'Whole look' : `${items.length} of ${look.products.length} items`}</p>
            <p className="text-xl font-semibold text-ink-deep">{formatKr(items.reduce((s, x) => s + x.price, 0))}</p>
          </div>
          <p className="text-xs text-ink-muted">Placeholder products and prices. Every 300 kr. at Level 1 counts towards a stamp.</p>
          <button
            disabled={items.length === 0}
            onClick={() => add(items.map((x) => x.id), `${items.length} ${items.length === 1 ? 'item' : 'items'} added to basket`)}
            className="mt-4 min-h-12 w-full rounded-full bg-brand text-base font-semibold text-white transition-opacity duration-150 active:opacity-80 disabled:opacity-40"
          >
            {items.length === look.products.length ? 'Add whole look to basket' : `Add ${items.length} ${items.length === 1 ? 'item' : 'items'} to basket`}
          </button>
        </Sheet>
        )
      })()}

      {toast && (
        <div role="status" className="absolute inset-x-4 top-16 z-40 flex items-center gap-3 rounded-control bg-ink-deep py-2 pl-4 pr-2 text-sm font-semibold text-white">
          <span className="flex-1">{toast}</span>
          <Link to="/basket" className="flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-ink-deep">View basket</Link>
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
}

function ReelItem({ reel, index, saved, onSave, onShop, onProduct }: ItemProps) {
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
    <section aria-label={`Look ${index + 1} of ${REELS.length}: ${reel.title}`} className="relative h-full w-full snap-start snap-always overflow-hidden">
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

      {/* Actions, top right (Figma "07 Reels"). Tap the video to pause; the hidden button does the same for keyboards. */}
      <div className="absolute right-1.5 top-[max(0.5rem,env(safe-area-inset-top))] flex gap-1.5 text-white">
        <ActionButton label={saved ? 'Saved' : 'Save look'} pressed={saved} onClick={onSave}>
          <BookmarkIcon filled={saved} className="h-[17px] w-[17px]" />
        </ActionButton>
        <ActionButton label="Shop all" onClick={onShop}>
          <BagIcon className="h-[17px] w-[17px]" />
        </ActionButton>
      </div>
      <button onClick={togglePlay} className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-16 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-ink-deep">
        {playing ? 'Pause video' : 'Play video'}
      </button>

      {/* Title and products */}
      <div className="absolute inset-x-0 bottom-0 pb-[92px] pl-4 text-white">
        <h2 className="sr-only">{reel.title}</h2>
        <ul className="flex gap-2 overflow-x-auto pb-1 pr-4 pt-2 [scrollbar-width:none]" aria-label="Products in this video">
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
    <button onClick={onClick} aria-pressed={pressed} className="flex h-11 w-11 flex-col items-center gap-px text-[8px] font-semibold leading-[1.4] [text-shadow:0_0_3px_rgb(0_0_0/0.9)]">
      <span className="flex h-[31px] w-[31px] items-center justify-center glass-dark rounded-full transition-colors duration-150 active:bg-black/50">{children}</span>
      {label}
    </button>
  )
}
