import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../../../hooks/useScrollAnimation'
import { services } from '../../../data/services'
import SectionTitle from '../../common/SectionTitle/SectionTitle'
import styles from './ServicesGrid.module.css'

export default function ServicesGrid() {
  const gridRef = useScrollAnimation({ childSelector: `.${styles.card}`, stagger: 0.1, y: 40 })

  return (
    <section className={`section section--surface-2 ${styles.section}`}>
      <div className="container">
        <SectionTitle
          tag="What We Do"
          title="Services for every scrap need"
          subtitle="From residential doorstep pickup to bulk industrial clearance — one call covers it all."
        />

        <div ref={gridRef} className={styles.grid}>
          {services.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`} className={styles.card}>
              <div className={styles.cardImg}>
                <img src={s.image} alt={s.title} loading="lazy" />
                <div className={styles.imgOverlay} />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardHeader}>
                  <span className={styles.icon} style={{ color: s.color }}>{s.icon}</span>
                  <h3 className={styles.cardTitle}>{s.title}</h3>
                </div>
                <p className={styles.cardDesc}>{s.shortDesc}</p>
                <span className={styles.arrow}>→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
