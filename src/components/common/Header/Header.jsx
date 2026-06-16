import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { site } from '../../../data/content'
import { services } from '../../../data/services'
import { categories } from '../../../data/categories'
import styles from './Header.module.css'

const navItems = [
  { label: 'Home', to: '/' },
  {
    label: 'Services',
    children: services.map(s => ({ label: s.title, to: `/services/${s.slug}` })),
  },
  {
    label: 'Categories',
    children: categories.map(c => ({ label: c.title, to: `/categories/${c.slug}` })),
  },
  { label: 'Our Industry', to: '/our-industry' },
  { label: 'Our Clients', to: '/clients' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const mobileMenuRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
    setOpenDropdown(null)
  }, [location])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const el = mobileMenuRef.current
    if (!el) return
    if (mobileOpen) {
      gsap.fromTo(el, { xPercent: 100 }, { xPercent: 0, duration: 0.45, ease: 'power3.out' })
    }
  }, [mobileOpen])

  const handleMobileClose = () => {
    const el = mobileMenuRef.current
    gsap.to(el, {
      xPercent: 100,
      duration: 0.35,
      ease: 'power3.in',
      onComplete: () => setMobileOpen(false),
    })
  }

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.inner}`}>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoIcon}>♻</span>
            <span>{site.name}</span>
          </Link>

          <nav className={styles.nav}>
            {navItems.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className={styles.dropdownWrap}
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button className={styles.navBtn}>
                    {item.label} <span className={styles.caret}>▾</span>
                  </button>
                  <div className={`${styles.dropdown} ${openDropdown === item.label ? styles.dropdownOpen : ''}`}>
                    {item.children.map(child => (
                      <NavLink key={child.to} to={child.to} className={styles.dropdownItem}>
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
                >
                  <span className={styles.linkText}>{item.label}</span>
                </NavLink>
              )
            )}
          </nav>

          <div className={styles.actions}>
            <a href="tel:+918380082002" className={styles.phone}>
              📞 {site.phone}
            </a>
            <Link to="/contact" className="btn btn--primary">Book Pickup</Link>
          </div>

          <button
            className={styles.hamburger}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className={styles.mobileOverlay} ref={mobileMenuRef}>
          <button className={styles.mobileClose} onClick={handleMobileClose}>✕</button>
          <Link to="/" className={styles.mobileLogo}>
            <span className={styles.logoIcon}>♻</span> {site.name}
          </Link>
          <nav className={styles.mobileNav}>
            {navItems.map((item) =>
              item.children ? (
                <div key={item.label} className={styles.mobileGroup}>
                  <span className={styles.mobileGroupLabel}>{item.label}</span>
                  {item.children.map(child => (
                    <Link key={child.to} to={child.to} className={styles.mobileLink}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link key={item.to} to={item.to} className={styles.mobileLink}>
                  {item.label}
                </Link>
              )
            )}
          </nav>
          <Link to="/contact" className={`btn btn--primary ${styles.mobileCtaBtn}`}>Book a Pickup</Link>
        </div>
      )}
    </>
  )
}
