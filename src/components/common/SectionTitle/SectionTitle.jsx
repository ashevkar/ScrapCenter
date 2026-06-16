import styles from './SectionTitle.module.css'

export default function SectionTitle({ tag, title, subtitle, light = false, center = true }) {
  return (
    <div className={`${styles.wrap} ${light ? styles.light : ''} ${center ? styles.center : ''}`}>
      {tag && <span className="tag">{tag}</span>}
      {title && <h2 className={styles.title}>{title}</h2>}
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  )
}
