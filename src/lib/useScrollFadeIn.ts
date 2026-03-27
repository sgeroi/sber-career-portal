'use client'

import { useEffect, useRef } from 'react'

export function useScrollFadeIn() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate all .fade-up children
            const fadeEls = entry.target.querySelectorAll('.fade-up')
            fadeEls.forEach((child, i) => {
              setTimeout(() => {
                child.classList.add('visible')
              }, i * 80)
            })
          }
        })
      },
      { threshold: 0.08 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}
