import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useParallax(yPercent = 30) {
  const triggerRef = useRef(null)
  const targetRef = useRef(null)

  useLayoutEffect(() => {
    const trigger = triggerRef.current
    const target = targetRef.current
    if (!trigger || !target) return

    const ctx = gsap.context(() => {
      gsap.to(target, {
        yPercent,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    })

    return () => ctx.revert()
  }, [yPercent])

  return { triggerRef, targetRef }
}
