'use client'

import { type RefObject, useEffect } from 'react'

/* A horizontal strip that drifts on its own and can also be moved by hand:
   swipe on touch, trackpad or wheel, or click-and-drag with a mouse.
   The strip holds two identical copies of its content, so it loops without a jump.
   It pauses while hovered, touched or dragged, and picks up again shortly after. */
export function useDrift(ref: RefObject<HTMLElement | null>, speed = 0.045) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let paused = false
    let visible = true
    let raf = 0
    let last = 0
    let pos = 1
    let resume: ReturnType<typeof setTimeout> | undefined
    let drag: { x: number; left: number; moved: boolean } | null = null
    let swallowClick = false

    const half = () => el.scrollWidth / 2
    const wrap = () => {
      const h = half()
      if (still || h <= el.clientWidth) return 0
      if (el.scrollLeft <= 0) {
        el.scrollLeft += h
        return h
      }
      if (el.scrollLeft >= h) {
        el.scrollLeft -= h
        return -h
      }
      return 0
    }

    const hold = () => {
      paused = true
      clearTimeout(resume)
    }
    const release = (delay = 1600) => {
      clearTimeout(resume)
      resume = setTimeout(() => (paused = false), delay)
    }

    const step = (t: number) => {
      const dt = last ? Math.min(t - last, 64) : 16
      last = t
      if (!paused && visible && !drag) {
        // Keep our own sub-pixel position; resync if the user moved the strip.
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft
        pos += dt * speed
        el.scrollLeft = pos
        pos += wrap()
      }
      raf = requestAnimationFrame(step)
    }

    const onScroll = () => {
      if (!drag) wrap()
    }
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') hold()
    }
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && !drag) release(500)
    }
    const onDown = (e: PointerEvent) => {
      hold()
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      drag = { x: e.clientX, left: el.scrollLeft, moved: false }
    }
    const onMove = (e: PointerEvent) => {
      if (!drag) return
      const dx = e.clientX - drag.x
      if (!drag.moved && Math.abs(dx) > 5) {
        drag.moved = true
        el.classList.add('is-dragging')
      }
      if (!drag.moved) return
      el.scrollLeft = drag.left - dx
      drag.left += wrap()
    }
    const onUp = () => {
      if (!drag) return
      swallowClick = drag.moved
      drag = null
      el.classList.remove('is-dragging')
      pos = el.scrollLeft
      release()
    }
    // A drag that ends over a card should not also open it.
    const onClick = (e: MouseEvent) => {
      if (!swallowClick) return
      swallowClick = false
      e.preventDefault()
      e.stopPropagation()
    }
    const noNativeDrag = (e: DragEvent) => e.preventDefault()
    const onWheel = () => {
      hold()
      release()
    }
    const onTouchEnd = () => release()

    el.scrollLeft = 1
    pos = el.scrollLeft
    if (!still) raf = requestAnimationFrame(step)
    el.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    el.addEventListener('click', onClick, true)
    el.addEventListener('dragstart', noNativeDrag)
    el.addEventListener('wheel', onWheel, { passive: true })
    el.addEventListener('touchstart', hold, { passive: true })
    el.addEventListener('touchend', onTouchEnd, { passive: true })
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(resume)
      io.disconnect()
      el.removeEventListener('scroll', onScroll)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      el.removeEventListener('click', onClick, true)
      el.removeEventListener('dragstart', noNativeDrag)
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('touchstart', hold)
      el.removeEventListener('touchend', onTouchEnd)
    }
  }, [ref, speed])
}
