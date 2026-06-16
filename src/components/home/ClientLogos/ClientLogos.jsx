import { useScrollAnimation } from '../../../hooks/useScrollAnimation'
import { clients } from '../../../data/content'
import SectionTitle from '../../common/SectionTitle/SectionTitle'
import styles from './ClientLogos.module.css'

export default function ClientLogos() {
  const sectionRef = useScrollAnimation({ y: 30 })

  const doubled = [...clients, ...clients]

  return (
    <section className={`section section--surface-2 ${styles.section}`} ref={sectionRef}>
      <div className="container">
        <SectionTitle
          tag="Our Clients"
          title="Trusted by leading companies"
          subtitle="Serving 200+ residential societies and 30+ corporate clients across Pune."
        />
      </div>

      <div className={styles.marqueeWrap}>
        <div className={styles.marquee}>
          {doubled.map((client, i) => (
            <div key={i} className={styles.logoCard}>
              <span className={styles.logoInitial}>{client[0]}</span>
              <span className={styles.logoName}>{client}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
