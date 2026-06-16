import { useScrollAnimation } from '../hooks/useScrollAnimation'
import Breadcrumb from '../components/common/Breadcrumb/Breadcrumb'
import SectionTitle from '../components/common/SectionTitle/SectionTitle'
import Newsletter from '../components/common/Newsletter/Newsletter'
import { clients } from '../data/content'
import styles from './OurClients.module.css'

const campaigns = [
  { society: 'Prayeja City', location: 'Pune', date: '16 Nov', kg: '2,400', families: 320 },
  { society: 'Sun Universe CHS', location: 'Pune', date: '07 Nov', kg: '1,890', families: 240 },
  { society: 'Nirmal Township', location: 'Pune', date: '02 Nov', kg: '3,100', families: 450 },
  { society: 'Rahul Park', location: 'Pune', date: '30 Mar', kg: '1,650', families: 200 },
  { society: 'Rahul Nisarg', location: 'Pune', date: '05 Mar', kg: '2,200', families: 280 },
  { society: 'Bella Casa', location: 'Pune', date: '01 Mar', kg: '1,400', families: 180 },
]

const testimonials = [
  { name: 'Ravi Kulkarni', role: 'Society Secretary, Sun Universe', text: 'ScrapCenter organised our entire campaign without a hitch. Residents were paid the same day. We\'ve booked them for next quarter already.' },
  { name: 'Priya Mehta', role: 'Facilities Manager, TCS Pune', text: 'E-waste disposal used to be a compliance headache. ScrapCenter gave us the certificate of destruction and handled everything in one visit.' },
  { name: 'Anand Patil', role: 'Construction PM, Kohinoor Group', text: 'They cleared 8 tonnes of scrap from our site in under 4 hours. The rate they offered was 15% better than what we were getting before.' },
]

export default function OurClients() {
  const heroRef = useScrollAnimation({ y: 50 })
  const clientsRef = useScrollAnimation({ childSelector: `.${styles.logoCard}`, stagger: 0.06, y: 30 })

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroBg} style={{ backgroundImage: "url(/images/scrap-yard-claw-pile.jpg)" }} />
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroContent}`} ref={heroRef}>
          <Breadcrumb crumbs={[{ label: 'Our Clients' }]} />
          <h1 className={styles.heroTitle}>Our Clients</h1>
          <p className={styles.heroSub}>Trusted by Pune's leading companies and residential communities for transparent, hassle-free scrap collection.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle tag="Corporate Clients" title="Branded clients who trust us" />
          <div ref={clientsRef} className={styles.clientsGrid}>
            {clients.map((name, i) => (
              <div key={i} className={styles.logoCard}>
                <span className={styles.initial}>{name[0]}</span>
                <span className={styles.clientName}>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface-2">
        <div className="container">
          <SectionTitle tag="Society Campaigns" title="Community drives we've run" subtitle="We organise bulk collection drives for residential societies every quarter." />
          <div className={styles.campaignTable}>
            <div className={styles.tableHead}>
              <span>Society</span>
              <span>Date</span>
              <span>KG Collected</span>
              <span>Families Served</span>
            </div>
            {campaigns.map((c, i) => (
              <div key={i} className={styles.tableRow}>
                <span className={styles.societyName}>{c.society} <small>{c.location}</small></span>
                <span>{c.date}</span>
                <span className={styles.kgHighlight}>{c.kg} kg</span>
                <span>{c.families}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle tag="Testimonials" title="What our clients say" />
          <div className={styles.testimonialGrid}>
            {testimonials.map((t, i) => (
              <div key={i} className={styles.testimonial}>
                <p className={styles.quote}>"{t.text}"</p>
                <div className={styles.author}>
                  <div className={styles.authorAvatar}>{t.name[0]}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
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
