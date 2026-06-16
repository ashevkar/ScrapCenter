import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import Breadcrumb from '../common/Breadcrumb/Breadcrumb'
import SectionTitle from '../common/SectionTitle/SectionTitle'
import Newsletter from '../common/Newsletter/Newsletter'
import styles from './CategoryPageTemplate.module.css'

export default function CategoryPageTemplate({ category }) {
  const heroRef = useScrollAnimation({ y: 60 })
  const contentRef = useScrollAnimation({ y: 40, delay: 0.1 })

  return (
    <>
      {/* Hero */}
      <section className={styles.hero} style={{ backgroundImage: `url(${category.heroImage})` }}>
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroContent}`} ref={heroRef}>
          <Breadcrumb crumbs={[{ label: 'Categories', to: '/' }, { label: category.title }]} />
          <span className={styles.icon} style={{ color: category.color }}>{category.icon}</span>
          <h1 className={styles.heroTitle}>{category.title}</h1>
          <p className={styles.heroDesc}>{category.shortDesc}</p>
          <Link to="/contact" className="btn btn--primary">Sell This Scrap →</Link>
        </div>
      </section>

      {/* Main */}
      <section className="section">
        <div className="container">
          <div className={styles.grid} ref={contentRef}>
            <div>
              <SectionTitle tag="About This Category" title={category.title} center={false} />
              <p className={styles.longDesc}>{category.longDesc}</p>

              <h3 className={styles.subHead}>What We Accept</h3>
              <div className={styles.itemGrid}>
                {category.items.map((item, i) => (
                  <div key={i} className={styles.itemChip}>
                    <span style={{ color: category.color }}>●</span> {item}
                  </div>
                ))}
              </div>

              <div className={styles.envBox}>
                <span className={styles.envIcon}>🌱</span>
                <div>
                  <strong>Environmental Impact</strong>
                  <p>{category.envImpact}</p>
                </div>
              </div>
            </div>

            <aside className={styles.sidebar}>
              <div className={styles.prepCard}>
                <h3>How to Prepare</h3>
                <ul className={styles.prepList}>
                  {category.preparation.map((tip, i) => (
                    <li key={i} className={styles.prepItem}>
                      <span className={styles.tipNum}>{i + 1}</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.ctaCard}>
                <h3>Ready to sell?</h3>
                <p>Book a free doorstep pickup and get paid on the spot at today's market rate.</p>
                <Link to="/contact" className="btn btn--primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Book Free Pickup →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
