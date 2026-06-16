import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../../../hooks/useScrollAnimation'
import { recycleList } from '../../../data/content'
import styles from './CompanyIntro.module.css'

const benefits = [
  { icon: '⚖️', label: 'Accurate Weight', desc: 'Electronic weighing machines, accurate to 10g' },
  { icon: '📈', label: 'Daily Rate Card', desc: 'Rates updated every morning at market open' },
  { icon: '💵', label: 'Instant Payment', desc: 'Cash or UPI on the spot — no wait, no cheques' },
  { icon: '🛡️', label: 'Trusted Collectors', desc: 'Background-verified, uniformed professionals' },
]

export default function CompanyIntro() {
  const leftRef = useScrollAnimation({ y: 50 })
  const rightRef = useScrollAnimation({ y: 50, delay: 0.15 })

  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.grid}>
          <div ref={leftRef} className={styles.imageCol}>
            <div className={styles.imgWrap}>
              <img
                src="/images/scrap-shop-workers.webp"
                alt="ScrapCenter team at work"
                className={styles.img}
                loading="lazy"
              />
              <div className={styles.badge}>
                <span className={styles.badgeNum}>7+</span>
                <span className={styles.badgeLabel}>Years of Experience</span>
              </div>
            </div>

            <div className={styles.videoCard}>
              <span className={styles.playBtn}>▶</span>
              <p>Watch our story</p>
            </div>
          </div>

          <div ref={rightRef} className={styles.textCol}>
            <span className="tag">About Us</span>
            <h2 className={styles.heading}>Pune's Digital Kabadiwala</h2>
            <p className={styles.lead}>
              ScrapCenter is an online scrap-selling platform that brings the traditional kabadiwala experience to your smartphone — with accurate weighing, transparent pricing and same-day payment.
            </p>
            <p className={styles.body}>
              We accept paper scrap, plastic, metals, reusable clothes, e-waste, tyres and glass bottles — from households, IT companies, packaging industries, construction sites, colleges and more.
            </p>

            <div className={styles.benefits}>
              {benefits.map((b, i) => (
                <div key={i} className={styles.benefit}>
                  <span className={styles.benefitIcon}>{b.icon}</span>
                  <div>
                    <strong>{b.label}</strong>
                    <p>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.recycles}>
              <p className={styles.recyclesLabel}>We buy:</p>
              <div className={styles.recycleChips}>
                {recycleList.map(item => (
                  <span key={item} className={styles.chip}>{item}</span>
                ))}
              </div>
            </div>

            <Link to="/about" className="btn btn--primary">Learn More About Us →</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
