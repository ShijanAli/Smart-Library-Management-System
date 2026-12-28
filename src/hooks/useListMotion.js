import { useLayoutEffect, useRef } from 'react'

// Leaving items fade out first; then the others move, so they do not run over each other.
const LEAVE = { duration: 200, easing: 'ease-out', fill: 'forwards' }
const MOVE = {
  duration: 500,
  delay: 130,
  easing: 'cubic-bezier(0.3, 0.7, 0.2, 1)',
  fill: 'backwards',
}
const ENTER = { duration: 420, delay: 230, easing: 'ease-out', fill: 'backwards' }

const fadeIn = (el) =>
  el.animate(
    [
      { opacity: 0, transform: 'scale(0.96)' },
      { opacity: 1, transform: 'none' },
    ],
    ENTER,
  )

// React has already removed or moved the item, so a copy fades out at the old place.
function fadeOutCopy(list, { el, x, y, width }) {
  const copy = el.cloneNode(true)
  delete copy.dataset.motionId
  copy.inert = true
  Object.assign(copy.style, {
    position: 'absolute',
    left: `${x}px`,
    top: `${y}px`,
    width: `${width}px`,
    pointerEvents: 'none',
  })
  list.append(copy)
  copy.animate([{ opacity: 1 }, { opacity: 0 }], LEAVE).onfinish = () => copy.remove()
}

// Animates a list when its items change: removed items fade out, the ones that stay slide to
// their new place, and new items fade in. An item that goes to another row AND column fades
// over instead of flying across the grid.
//   const listRef = useListMotion(view)
//   <ul ref={listRef}> {items.map((i) => <li key={i.id} data-motion-id={i.id}>...)} </ul>
// The nearest parent of the list needs `relative`. When `layout` changes (grid <-> list)
// everything just fades in, because sliding between two different layouts looks messy.
export function useListMotion(layout) {
  const listRef = useRef(null)
  const last = useRef(null)

  // No dependency list on purpose: positions must be compared after every render.
  useLayoutEffect(() => {
    const list = listRef.current
    const before = last.current
    const items = new Map()
    for (const el of list?.children ?? []) {
      const id = el.dataset.motionId
      if (id)
        items.set(id, { el, x: el.offsetLeft, y: el.offsetTop, width: el.offsetWidth })
    }
    last.current = { layout, items }

    // `before` is null on the first visit, which should not animate.
    if (!list || !before) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    if (before.layout !== layout) {
      items.forEach(({ el }) => fadeIn(el))
      return
    }

    items.forEach(({ el, x, y }, id) => {
      const old = before.items.get(id)
      if (!old) {
        fadeIn(el)
        return
      }
      if (old.x === x && old.y === y) return
      // If the item is still sliding from the last change, continue from where it is now.
      const now = new DOMMatrix(getComputedStyle(el).transform)
      el.getAnimations().forEach((a) => a.cancel())
      if (old.x !== x && Math.abs(old.y - y) > el.offsetHeight / 2) {
        fadeOutCopy(list, { ...old, el })
        fadeIn(el)
        return
      }
      const from = `translate(${old.x - x + now.e}px, ${old.y - y + now.f}px)`
      el.animate([{ transform: from }, { transform: 'none' }], MOVE)
    })

    before.items.forEach((old, id) => {
      if (!items.has(id)) fadeOutCopy(list, old)
    })
  })

  return listRef
}
