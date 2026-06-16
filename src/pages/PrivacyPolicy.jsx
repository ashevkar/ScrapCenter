import Breadcrumb from '../components/common/Breadcrumb/Breadcrumb'
import { site } from '../data/content'
import styles from './LegalPage.module.css'

export default function PrivacyPolicy() {
  return (
    <section className={styles.page}>
      <div className="container">
        <div className={styles.hero}>
          <Breadcrumb crumbs={[{ label: 'Privacy Policy' }]} />
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.updated}>Last updated: January 2026</p>
        </div>

        <div className={styles.content}>
          <h2>1. Information We Collect</h2>
          <p>When you use ScrapCenter's services, we collect the following information:</p>
          <ul>
            <li>Name, phone number, and email address provided during registration or pickup booking</li>
            <li>Pickup address and location data to schedule and route collections</li>
            <li>Payment information (transaction references only — we do not store full card/bank details)</li>
            <li>Device and usage data when you use our mobile app or website</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>Your information is used solely to:</p>
          <ul>
            <li>Schedule and confirm pickup appointments</li>
            <li>Contact you regarding your booking or account</li>
            <li>Process payments and issue receipts</li>
            <li>Send rate card updates and service alerts (with your consent)</li>
            <li>Improve our services and respond to your enquiries</li>
          </ul>

          <h2>3. Data Sharing</h2>
          <p>We do not sell, trade or rent your personal information to third parties. We may share data only with:</p>
          <ul>
            <li>Our field collectors (name, contact, address — for pickup fulfilment only)</li>
            <li>Payment processors for transaction settlement</li>
            <li>Government authorities if legally required</li>
          </ul>

          <h2>4. Data Retention</h2>
          <p>We retain your personal information for as long as your account is active or as needed to provide services. You may request deletion of your data at any time by contacting us at {site.email}.</p>

          <h2>5. Cookies</h2>
          <p>Our website uses essential cookies for functionality and analytics cookies (with your consent) to understand how visitors use the site. You can manage cookie preferences in your browser settings.</p>

          <h2>6. Your Rights</h2>
          <p>Under applicable Indian data protection law, you have the right to access, correct, or delete your personal data. Contact us at {site.email} to exercise these rights.</p>

          <h2>7. Contact</h2>
          <p>For privacy-related queries, contact us at {site.email} or {site.phone}.</p>
        </div>
      </div>
    </section>
  )
}
