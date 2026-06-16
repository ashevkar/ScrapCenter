import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import Breadcrumb from '../components/common/Breadcrumb/Breadcrumb'
import SectionTitle from '../components/common/SectionTitle/SectionTitle'
import Newsletter from '../components/common/Newsletter/Newsletter'
import { industries } from '../data/content'
import { services } from '../data/services'
import styles from './OurIndustry.module.css'

const sectors = [
  { icon: '🏢', label: 'Residential Societies', count: '200+' },
  { icon: '🏭', label: 'Manufacturing Units', count: '30+' },
  { icon: '🎓', label: 'Educational Institutions', count: '50+' },
  { icon: '💻', label: 'IT Companies', count: '40+' },
  { icon: '🏗️', label: 'Construction Sites', count: '25+' },
  { icon: '🏦', label: 'Banks & Offices', count: '60+' },
]

export default function OurIndustry() {
  const heroRef = useScrollAnimation({ y: 50 })
  const sectorsRef = useScrollAnimation({ childSelector: `.${styles.sectorCard}`, stagger: 0.08, y: 30 })

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroBg} style={{ backgroundImage: "url(/images/scrap-loading-trucks.jpeg)" }} />
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroContent}`} ref={heroRef}>
          <Breadcrumb crumbs={[{ label: 'Our Industry' }]} />
          <h1 className={styles.heroTitle}>Industries We Serve</h1>
          <p className={styles.heroSub}>From residential apartments to heavy industries — ScrapCenter handles all commercial and institutional scrap needs across Pune.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle tag="Coverage" title="Every sector, covered" subtitle="We deploy dedicated crews with the right vehicles and expertise for each industry type." />
          <div ref={sectorsRef} className={styles.sectorGrid}>
            {sectors.map((s, i) => (
              <div key={i} className={styles.sectorCard}>
                <span className={styles.sectorIcon}>{s.icon}</span>
                <span className={styles.sectorCount}>{s.count}</span>
                <span className={styles.sectorLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface-2">
        <div className="container">
          <SectionTitle tag="Solutions" title="Industry-specific solutions" />
          <div className={styles.industryCards}>
            {industries.map((ind, i) => (
              <div key={i} className={styles.industryCard}>
                <div className={styles.indImgWrap}>
                  <img src={ind.image} alt={ind.title} loading="lazy" />
                </div>
                <div className={styles.indBody}>
                  <span className={styles.indIcon}>{ind.icon}</span>
                  <h3>{ind.title}</h3>
                  <p>{ind.desc}</p>
                  <Link to="/contact" className="btn btn--primary" style={{ marginTop: '1.25rem' }}>Get a Quote →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle tag="Our Services" title="All service offerings" subtitle="Each service is tailored to the specific needs of that industry or use case." />
          <div className={styles.servicesGrid}>
            {services.map(s => (
              <Link key={s.slug} to={`/services/${s.slug}`} className={styles.serviceLink}>
                <span className={styles.svcIcon} style={{ color: s.color }}>{s.icon}</span>
                <span className={styles.svcTitle}>{s.title}</span>
                <span className={styles.svcArrow}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
