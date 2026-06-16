import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import Breadcrumb from '../components/common/Breadcrumb/Breadcrumb'
import SectionTitle from '../components/common/SectionTitle/SectionTitle'
import Newsletter from '../components/common/Newsletter/Newsletter'
import { recycleList, industries, steps, site } from '../data/content'
import styles from './About.module.css'

const values = [
  { icon: '🌍', title: 'Sustainability', desc: 'Every kilogram we collect is diverted from a landfill. Recycling is the core of everything we do.' },
  { icon: '🤝', title: 'Transparency', desc: 'Our weighing machines are calibrated and visible. Our rate cards are published daily.' },
  { icon: '⚡', title: 'Speed', desc: 'Same-day pickups. Instant payment. We respect your time as much as you do.' },
  { icon: '🛡️', title: 'Trust', desc: 'Background-verified collectors in uniform. A name and face you can hold accountable.' },
]

export default function About() {
  const heroRef = useScrollAnimation({ y: 50 })
  const valuesRef = useScrollAnimation({ childSelector: '.value-card', stagger: 0.1, y: 40 })
  const recycleRef = useScrollAnimation({ y: 40, delay: 0.1 })

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} style={{ backgroundImage: "url(/images/scrap-yard-aerial.webp)" }} />
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroContent}`} ref={heroRef}>
          <Breadcrumb crumbs={[{ label: 'About Us' }]} />
          <h1 className={styles.heroTitle}>Pune's Digital Kabadiwala</h1>
          <p className={styles.heroSub}>
            Three brothers. A college dorm. A mission to modernise recycling. Today, ScrapCenter is Pune's most trusted doorstep scrap collection platform — serving 20,000+ customers and recycling 50,000+ metric tonnes of material.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container">
          <div className={styles.storyGrid}>
            <div ref={useScrollAnimation({ y: 50 })}>
              <span className="tag">Our Story</span>
              <h2 className={styles.storyHeading}>From a college project to a Rs 2 Cr recycling business</h2>
              <p>ScrapCenter began as a final-year engineering project — a simple idea: make the traditional kabadiwala reliable, transparent and accessible via a smartphone.</p>
              <br />
              <p>With zero external funding, we bootstrapped our way from a single vehicle to a fleet, from door-to-door residential pickups to bulk industrial clearances. Today we serve IT companies, packaging factories, construction sites, colleges, banks and thousands of individual households — all across Pune.</p>
              <br />
              <p>Our platform has been covered by Hindustan Times, The Better India, Inshorts and more — because the story of three brothers turning scrap into a sustainable business resonates with India.</p>
              <br />
              <div className={styles.stats}>
                <div><strong>7+</strong><span>Years</span></div>
                <div><strong>20k+</strong><span>Customers</span></div>
                <div><strong>10 lakh+</strong><span>Kg recycled</span></div>
              </div>
            </div>
            <div className={styles.storyImg}>
              <img
                src="/images/scrap-shop-workers.webp"
                alt="ScrapCenter team"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section section--surface-2">
        <div className="container">
          <SectionTitle tag="How It Works" title="Our simple 4-step process" center />
          <div className={styles.processGrid}>
            {steps.map((s, i) => (
              <div key={i} className={styles.processStep}>
                <div className={styles.stepNum}>{s.number}</div>
                <div className={styles.stepIcon}>{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <SectionTitle tag="Our Values" title="What drives us every day" />
          <div ref={valuesRef} className={styles.valuesGrid}>
            {values.map((v, i) => (
              <div key={i} className={`${styles.valueCard} value-card`}>
                <span className={styles.valueIcon}>{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recycle List */}
      <section className="section section--dark">
        <div className="container" ref={recycleRef}>
          <SectionTitle
            tag="What We Recycle"
            title="One of the largest full-service scrap collectors in Pune"
            light
          />
          <div className={styles.recycleGrid}>
            {recycleList.map(item => (
              <div key={item} className={styles.recycleItem}>
                <span className={styles.recycleCheck}>✓</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section">
        <div className="container">
          <SectionTitle tag="Industries We Serve" title="Solutions for every sector" />
          <div className={styles.industryGrid}>
            {industries.map((ind, i) => (
              <div key={i} className={styles.industryCard}>
                <img src={ind.image} alt={ind.title} loading="lazy" />
                <div className={styles.industryBody}>
                  <span className={styles.indIcon}>{ind.icon}</span>
                  <h3>{ind.title}</h3>
                  <p>{ind.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
