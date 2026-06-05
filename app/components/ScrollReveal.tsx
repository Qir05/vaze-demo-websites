'use client'

import { useEffect, useRef, type ReactNode } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  scale?: boolean
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  scale = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    el.classList.add(scale ? 'sr-initial-scale' : 'sr-initial')

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setTimeout(() => {
          el.classList.remove('sr-initial', 'sr-initial-scale')
          el.classList.add(scale ? 'sr-animate-scale' : 'sr-animate')
        }, delay)
        io.unobserve(el)
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [delay, scale])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
