import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function usePinnedSection(stepCount = 3) {
  const containerRef = useRef(null)

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return

    const steps = container.querySelectorAll('.pin-step')
    if (!steps.length) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          pin: true,
          start: 'top top',
          end: `+=${stepCount * window.innerHeight}`,
          scrub: 1,
        },
      })

      steps.forEach((step, i) => {
        if (i === 0) {
          tl.from(step, { xPercent: 100, opacity: 0, duration: 1 }, i)
          tl.to(step, { xPercent: -120, opacity: 0, duration: 1 }, i + 0.8)
        } else if (i < steps.length - 1) {
          tl.from(step, { xPercent: 100, opacity: 0, duration: 1 }, i)
          tl.to(step, { xPercent: -120, opacity: 0, duration: 1 }, i + 0.8)
        } else {
          tl.from(step, { xPercent: 100, opacity: 0, duration: 1 }, i)
        }
      })
    }, container)

    return () => ctx.revert()
  }, [stepCount])

  return containerRef
}
