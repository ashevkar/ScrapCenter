import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { useMagneticButton } from '../../hooks/useMagneticButton'
import Breadcrumb from '../common/Breadcrumb/Breadcrumb'
import SectionTitle from '../common/SectionTitle/SectionTitle'
import Newsletter from '../common/Newsletter/Newsletter'
import styles from './ServicePageTemplate.module.css'

export default function ServicePageTemplate({ service }) {
  const heroRef = useScrollAnimation({ y: 60 })
  const contentRef = useScrollAnimation({ y: 40, delay: 0.1 })
  const ctaRef = useMagneticButton(0.25)

  return (
    <>
      {/* Hero */}
      <section className={styles.hero} style={{ backgroundImage: `url(${service.heroImage})` }}>
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroContent}`} ref={heroRef}>
          <Breadcrumb crumbs={[{ label: 'Services', to: '/' }, { label: service.title }]} />
          <span className={styles.icon} style={{ color: service.color }}>{service.icon}</span>
          <h1 className={styles.heroTitle}>{service.title}</h1>
          <p className={styles.heroDesc}>{service.shortDesc}</p>
          <Link to="/contact">
            <button ref={ctaRef} className="btn btn--primary">Book This Service →</button>
          </Link>
        </div>
      </section>

      {/* Main Content */}
      <section className="section">
        <div className="container">
          <div className={styles.grid} ref={contentRef}>
            <div className={styles.mainContent}>
              <SectionTitle
                tag="Overview"
                title={service.title}
                center={false}
              />
              <p className={styles.longDesc}>{service.longDesc}</p>

              <h3 className={styles.subHeading}>Materials We Accept</h3>
              <ul className={styles.materialList}>
                {service.materials.map((m, i) => (
                  <li key={i} className={styles.materialItem}>
                    <span className={styles.checkIcon}>✓</span>
                    {m}
                  </li>
                ))}
              </ul>
            </div>

            <aside className={styles.sidebar}>
              <div className={styles.featuresCard}>
                <h3 className={styles.featuresTitle}>What's Included</h3>
                <ul className={styles.featureList}>
                  {service.features.map((f, i) => (
                    <li key={i} className={styles.featureItem}>
                      <span className={styles.featureDot} style={{ background: service.color }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.ctaCard}>
                <h3>Ready to book?</h3>
                <p>Get a free pickup scheduled today. No minimum quantity.</p>
                <Link to="/contact" className="btn btn--primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Book a Pickup →
                </Link>
                <a href="tel:+918380082002" className={styles.callLink}>or call +91 83 8008 2002</a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Promo Image Strip */}
      <div className={styles.imageStrip}>
        <img src={service.image} alt={service.title} loading="lazy" />
        <div className={styles.stripOverlay}>
          <div className="container">
            <h2 className={styles.stripHeading}>Start recycling with ScrapCenter today</h2>
            <Link to="/contact" className="btn btn--primary">Book Free Pickup →</Link>
          </div>
        </div>
      </div>

      <Newsletter />
    </>
  )
}
