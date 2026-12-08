import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

/*
  Every popup (sheets, dialogs) renders here: on top of the whole app frame, not inside the scrolling page.
  While one is open the page behind it can't scroll, so nothing slides or shows through under the card.
*/
let openCount = 0

function lockPage(lock: boolean) {
  const main = document.querySelector('main')
  if (!main) return
  if (lock) {
    main.style.overflowY = 'hidden'
    main.style.touchAction = 'none'
  } else {
    main.style.overflowY = ''
    main.style.touchAction = ''
  }
}

export function Overlay({ children }: { children: ReactNode }) {
  useEffect(() => {
    openCount += 1
    lockPage(true)
    return () => {
      openCount -= 1
      if (openCount === 0) lockPage(false)
    }
  }, [])
  const target = document.getElementById('app-frame') ?? document.body
  return createPortal(children, target)
}
