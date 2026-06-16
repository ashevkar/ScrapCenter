import { useScrollAnimation } from '../../../hooks/useScrollAnimation'
import { news } from '../../../data/content'
import SectionTitle from '../../common/SectionTitle/SectionTitle'
import styles from './NewsSection.module.css'

export default function NewsSection() {
  const gridRef = useScrollAnimation({ childSelector: `.${styles.card}`, stagger: 0.12, y: 40 })

  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          tag="In the News"
          title="ScrapCenter in the press"
          subtitle="Our story has caught the attention of India's leading publications."
        />

        <div ref={gridRef} className={styles.grid}>
          {news.map((item, i) => (
            <a key={i} href={item.url} target="_blank" rel="noopener noreferrer" className={styles.card}>
              <div className={styles.imgWrap}>
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className={styles.source}>{item.source}</div>
              </div>
              <div className={styles.body}>
                <time className={styles.date}>{item.date}</time>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.excerpt}>{item.excerpt}</p>
                <span className={styles.readMore}>Read article →</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
