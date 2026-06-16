import { useRef } from 'react'
import { useScrollAnimation } from '../../../hooks/useScrollAnimation'
import { steps } from '../../../data/content'
import SectionTitle from '../../common/SectionTitle/SectionTitle'
import styles from './StepsSection.module.css'

export default function StepsSection() {
  const sectionRef = useScrollAnimation({ y: 40 })

  return (
    <section className={`section section--surface-2 ${styles.section}`} ref={sectionRef}>
      <div className="container">
        <SectionTitle
          tag="How It Works"
          title="Three steps to get paid for your scrap"
          subtitle="Book in under a minute. Get cash the same day. It's that simple."
        />

        <div className={styles.steps}>
          {steps.map((step, i) => (
            <div key={i} className={styles.step}>
              <div className={styles.iconWrap}>
                <span className={styles.icon}>{step.icon}</span>
                <span className={styles.number}>{step.number}</span>
              </div>
              <div className={styles.connector} />
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.desc}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
