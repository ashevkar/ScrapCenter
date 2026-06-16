import { Link } from 'react-router-dom'
import { site } from '../../../data/content'
import { services } from '../../../data/services'
import { categories } from '../../../data/categories'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <span className={styles.logoIcon}>♻</span>
              <span>{site.name}</span>
            </Link>
            <p className={styles.tagline}>{site.tagline}</p>
            <p className={styles.address}>{site.address}</p>
          </div>

          <div>
            <h4 className={styles.colTitle}>Services</h4>
            <ul className={styles.links}>
              {services.slice(0, 5).map(s => (
                <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={styles.colTitle}>Categories</h4>
            <ul className={styles.links}>
              {categories.map(c => (
                <li key={c.slug}><Link to={`/categories/${c.slug}`}>{c.title}</Link></li>
              ))}
            </ul>
            <h4 className={styles.colTitle} style={{ marginTop: '1.5rem' }}>Company</h4>
            <ul className={styles.links}>
              <li><Link to="/our-industry">Our Industry</Link></li>
              <li><Link to="/clients">Our Clients</Link></li>
              <li><Link to="/about">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className={styles.colTitle}>Contact</h4>
            <ul className={styles.contactList}>
              <li>
                <span className={styles.contactIcon}>📞</span>
                <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
              </li>
              <li>
                <span className={styles.contactIcon}>✉️</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            </ul>
            <div className={styles.legal}>
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms">Terms & Conditions</Link>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© 2026 {site.name} — All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
