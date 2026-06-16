import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <span className={styles.emoji}>♻️</span>
        <h1 className={styles.code}>404</h1>
        <h2 className={styles.title}>Page not found</h2>
        <p className={styles.body}>This page has been recycled. Let's get you back on track.</p>
        <Link to="/" className="btn btn--primary">Back to Home →</Link>
      </div>
    </div>
  )
}
