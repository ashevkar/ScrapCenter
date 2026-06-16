import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollAnimation(options = {}) {
  const ref = useRef(null)
  const {
    y = 60,
    opacity = 0,
    duration = 0.9,
    ease = 'power3.out',
    start = 'top 85%',
    stagger = 0,
    delay = 0,
    childSelector = null,
  } = options

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const targets = childSelector ? el.querySelectorAll(childSelector) : el

      if (childSelector && targets.length > 1) {
        gsap.from(targets, {
          y,
          opacity,
          duration,
          ease,
          delay,
          stagger: stagger || 0.12,
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        })
      } else {
        gsap.from(targets, {
          y,
          opacity,
          duration,
          ease,
          delay,
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        })
      }
    }, el)

    return () => ctx.revert()
  }, [])

  return ref
}
