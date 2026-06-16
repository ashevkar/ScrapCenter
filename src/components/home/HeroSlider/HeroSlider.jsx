import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { heroSlides } from '../../../data/content'
import styles from './HeroSlider.module.css'

function splitWords(text) {
  return text.split(' ').map((word, i) => (
    <span key={i} className={styles.word}>{word} </span>
  ))
}

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const slidesRef = useRef([])
  const timerRef = useRef(null)

  const animateIn = (idx) => {
    const slide = slidesRef.current[idx]
    if (!slide) return
    const words = slide.querySelectorAll(`.${styles.word}`)
    const bg = slide.querySelector(`.${styles.bg}`)

    gsap.set(slide, { display: 'flex', opacity: 1 })
    gsap.fromTo(words, { yPercent: 110, opacity: 0 }, {
      yPercent: 0, opacity: 1,
      stagger: 0.055,
      duration: 0.8,
      ease: 'power3.out',
    })
    gsap.fromTo(bg, { scale: 1.08 }, { scale: 1, duration: 6, ease: 'power1.out' })
  }

  const animateOut = (idx, onComplete) => {
    const slide = slidesRef.current[idx]
    if (!slide) return onComplete?.()
    const words = slide.querySelectorAll(`.${styles.word}`)
    gsap.to(words, {
      yPercent: -110,
      opacity: 0,
      stagger: 0.03,
      duration: 0.4,
      ease: 'power2.in',
      onComplete() {
        gsap.set(slide, { display: 'none' })
        onComplete?.()
      },
    })
  }

  const goTo = (next) => {
    clearTimeout(timerRef.current)
    animateOut(current, () => {
      setCurrent(next)
      animateIn(next)
      scheduleNext(next)
    })
  }

  const scheduleNext = (idx) => {
    timerRef.current = setTimeout(() => {
      const next = (idx + 1) % heroSlides.length
      goTo(next)
    }, 5500)
  }

  useEffect(() => {
    // Init first slide
    slidesRef.current.forEach((s, i) => {
      if (s) gsap.set(s, { display: i === 0 ? 'flex' : 'none' })
    })
    animateIn(0)
    scheduleNext(0)
    return () => clearTimeout(timerRef.current)
  }, [])

  return (
    <section className={styles.hero}>
      {heroSlides.map((slide, i) => (
        <div
          key={i}
          ref={el => slidesRef.current[i] = el}
          className={styles.slide}
          style={{ display: i === 0 ? 'flex' : 'none' }}
        >
          <div
            className={styles.bg}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className={styles.overlay} />

          <div className={`container ${styles.content}`}>
            <div className={styles.badge}>7+ years · 20k+ customers · Pune</div>
            <h1 className={styles.headline}>
              <span className={styles.line}>{splitWords(slide.headline)}</span>
              <span className={`${styles.line} ${styles.accent}`}>{splitWords(slide.subHeadline)}</span>
            </h1>
            <p className={`${styles.word} ${styles.body}`}>{slide.body}</p>
            <div className={`${styles.word} ${styles.ctas}`}>
              <Link to="/contact" className="btn btn--primary">{slide.cta} →</Link>
              <a href="tel:+918380082002" className="btn btn--outline">📞 Call Now</a>
            </div>
          </div>
        </div>
      ))}

      {/* Prev / Next arrows */}
      <button
        className={`${styles.navBtn} ${styles.navPrev}`}
        onClick={() => goTo((current - 1 + heroSlides.length) % heroSlides.length)}
        aria-label="Previous slide"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <button
        className={`${styles.navBtn} ${styles.navNext}`}
        onClick={() => goTo((current + 1) % heroSlides.length)}
        aria-label="Next slide"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Dots */}
      <div className={styles.dots}>
        {heroSlides.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <div className={styles.scrollHint}>
        <span className={styles.scrollLine} />
        <span>Scroll</span>
      </div>
    </section>
  )
}
