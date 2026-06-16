import { useRef, useState } from 'react'
import gsap from 'gsap'
import styles from './Newsletter.module.css'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const inputRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.includes('@')) {
      gsap.to(inputRef.current, {
        x: [-8, 8, -6, 6, -4, 4, 0],
        duration: 0.4,
        ease: 'none',
      })
      return
    }
    setDone(true)
  }

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.text}>
            <h3 className={styles.heading}>Stay in the Loop</h3>
            <p>Get rate card updates, collection drive alerts and recycling tips delivered to your inbox.</p>
          </div>
          {done ? (
            <p className={styles.success}>You're subscribed! ✓</p>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className={styles.input}
                required
              />
              <button type="submit" className={`btn btn--primary ${styles.submitBtn}`}>Subscribe</button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
