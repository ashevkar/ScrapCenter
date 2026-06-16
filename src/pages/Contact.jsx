import { useState, useRef } from 'react'
import gsap from 'gsap'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import Breadcrumb from '../components/common/Breadcrumb/Breadcrumb'
import Newsletter from '../components/common/Newsletter/Newsletter'
import { site } from '../data/content'
import styles from './Contact.module.css'

export default function Contact() {
  const heroRef = useScrollAnimation({ y: 50 })
  const formRef = useScrollAnimation({ y: 40, delay: 0.1 })
  const submitRef = useRef(null)

  const FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORM_ID'

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', agreed: false })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = e => {
    const { name, value, type, checked } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.agreed) {
      gsap.to(submitRef.current, {
        x: [-6, 6, -4, 4, 0],
        duration: 0.35,
        ease: 'none',
      })
      return
    }
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      })
      if (res.ok) {
        setSent(true)
      } else {
        setError('Something went wrong. Please try again.')
      }
    } catch {
      setError('Network error. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroBg} style={{ backgroundImage: "url(/images/scrap-yard-claw-pile.jpg)" }} />
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroContent}`} ref={heroRef}>
          <Breadcrumb crumbs={[{ label: 'Contact Us' }]} />
          <h1 className={styles.heroTitle}>Get in Touch</h1>
          <p className={styles.heroSub}>Book a pickup, ask about rates, or just say hello. We respond within 2 hours.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            {/* Info */}
            <div className={styles.infoCol}>
              <h2 className={styles.infoHeading}>Contact Information</h2>

              <div className={styles.contactCards}>
                <div className={styles.contactCard}>
                  <span className={styles.ccIcon}>📞</span>
                  <div>
                    <strong>Phone</strong>
                    <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
                  </div>
                </div>
                <div className={styles.contactCard}>
                  <span className={styles.ccIcon}>✉️</span>
                  <div>
                    <strong>Email</strong>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </div>
                </div>
                <div className={styles.contactCard}>
                  <span className={styles.ccIcon}>📍</span>
                  <div>
                    <strong>Address</strong>
                    <span>{site.address}</span>
                  </div>
                </div>
              </div>

              <div className={styles.mapPlaceholder}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.271!2d73.8200!3d18.4600!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDI3JzM2LjAiTiA3M8KwNDknMTIuMCJF!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="240"
                  style={{ border: 0, borderRadius: 'var(--radius-md)' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="ScrapCenter Location"
                />
              </div>
            </div>

            {/* Form */}
            <div ref={formRef}>
              <h2 className={styles.formHeading}>Send a Message</h2>

              {sent ? (
                <div className={styles.successMsg}>
                  <span>✓</span>
                  <div>
                    <strong>Message sent!</strong>
                    <p>We'll get back to you within 2 hours during business hours.</p>
                  </div>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit}>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label>Full Name *</label>
                      <input name="name" type="text" value={form.name} onChange={handleChange} placeholder="Your name" required />
                    </div>
                    <div className={styles.field}>
                      <label>Email *</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label>Subject</label>
                    <input name="subject" type="text" value={form.subject} onChange={handleChange} placeholder="What's this about?" />
                  </div>

                  <div className={styles.field}>
                    <label>Message *</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tell us about your scrap or ask a question..." required />
                  </div>

                  <label className={styles.checkboxLabel}>
                    <input name="agreed" type="checkbox" checked={form.agreed} onChange={handleChange} />
                    <span>I accept the <a href="/terms">Terms & Conditions</a> and <a href="/privacy-policy">Privacy Policy</a></span>
                  </label>

                  {error && <p style={{ color: 'red', marginBottom: '0.75rem', fontSize: '0.9rem' }}>{error}</p>}
                  <button ref={submitRef} type="submit" className="btn btn--primary" disabled={loading}>
                    {loading ? 'Sending…' : 'Send Message →'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
