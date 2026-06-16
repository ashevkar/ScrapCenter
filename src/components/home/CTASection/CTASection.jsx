import { Link } from 'react-router-dom'
import { useMagneticButton } from '../../../hooks/useMagneticButton'
import { useScrollAnimation } from '../../../hooks/useScrollAnimation'
import { site } from '../../../data/content'
import styles from './CTASection.module.css'

export default function CTASection() {
  const primaryRef = useMagneticButton(0.25)
  const sectionRef = useScrollAnimation({ y: 50 })

  return (
    <section className={styles.section}>
      <div className={styles.bg} />
      <div className="container">
        <div ref={sectionRef} className={styles.inner}>
          <div className={styles.text}>
            <h2 className={styles.heading}>Ready to turn your scrap into cash?</h2>
            <p className={styles.sub}>Book a free doorstep pickup. Our collector arrives same day with a weighing machine. Cash paid on the spot.</p>
          </div>
          <div className={styles.actions}>
            <Link to="/contact">
              <button ref={primaryRef} className={`btn btn--dark ${styles.primaryBtn}`}>
                Book a Free Pickup →
              </button>
            </Link>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`} className={`btn ${styles.phoneBtn}`}>
              📞 {site.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
