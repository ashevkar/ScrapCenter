import { useCounterAnimation } from '../../../hooks/useCounterAnimation'
import { useScrollAnimation } from '../../../hooks/useScrollAnimation'
import { stats } from '../../../data/content'
import styles from './StatsSection.module.css'

function StatCard({ stat }) {
  const numRef = useCounterAnimation(stat.value, stat.suffix)
  return (
    <div className={styles.card}>
      <span ref={numRef} className={styles.number}>0{stat.suffix}</span>
      <strong className={styles.label}>{stat.label}</strong>
      <p className={styles.desc}>{stat.desc}</p>
    </div>
  )
}

export default function StatsSection() {
  const sectionRef = useScrollAnimation({ y: 40 })

  return (
    <section className={`section section--dark ${styles.section}`} ref={sectionRef}>
      <div className="container">
        <div className={styles.header}>
          <span className="tag">Why Choose Us</span>
          <h2 className={styles.heading}>Numbers that speak for themselves</h2>
        </div>

        <div className={styles.grid}>
          {stats.map((s, i) => (
            <StatCard key={i} stat={s} />
          ))}
        </div>
      </div>
    </section>
  )
}
