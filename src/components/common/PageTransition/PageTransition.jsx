import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import styles from './PageTransition.module.css'

export default function PageTransition({ children }) {
  const overlayRef = useRef(null)
  const location = useLocation()
  const prevKey = useRef(location.key)

  useEffect(() => {
    if (prevKey.current === location.key) return
    prevKey.current = location.key

    const overlay = overlayRef.current
    if (!overlay) return

    const tl = gsap.timeline()
    tl.set(overlay, { yPercent: 0, display: 'block' })
    tl.to(overlay, { yPercent: -100, duration: 0.55, ease: 'power3.inOut', delay: 0.05 })
    tl.set(overlay, { display: 'none' })

    window.scrollTo(0, 0)
  }, [location.key])

  useEffect(() => {
    const overlay = overlayRef.current
    if (!overlay) return
    gsap.fromTo(
      overlay,
      { yPercent: 100, display: 'block' },
      { yPercent: 0, duration: 0.0, ease: 'none', onComplete: () => {
        gsap.to(overlay, { yPercent: -100, duration: 0.55, ease: 'power3.inOut', delay: 0.05, onComplete: () => {
          gsap.set(overlay, { display: 'none' })
        }})
      }}
    )
  }, [])

  return (
    <>
      <div ref={overlayRef} className={styles.overlay} />
      {children}
    </>
  )
}
