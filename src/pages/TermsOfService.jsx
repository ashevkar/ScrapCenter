import Breadcrumb from '../components/common/Breadcrumb/Breadcrumb'
import { site } from '../data/content'
import styles from './LegalPage.module.css'

export default function TermsOfService() {
  return (
    <section className={styles.page}>
      <div className="container">
        <div className={styles.hero}>
          <Breadcrumb crumbs={[{ label: 'Terms & Conditions' }]} />
          <h1 className={styles.title}>Terms & Conditions</h1>
          <p className={styles.updated}>Last updated: January 2026</p>
        </div>

        <div className={styles.content}>
          <h2>1. Acceptance of Terms</h2>
          <p>By using ScrapCenter's website, mobile app or services, you agree to these Terms and Conditions. If you do not agree, please do not use our services.</p>

          <h2>2. Services</h2>
          <p>ScrapCenter provides doorstep scrap collection and recycling services. We reserve the right to:</p>
          <ul>
            <li>Decline to collect material that is hazardous, contaminated or not among our accepted categories</li>
            <li>Adjust pickup schedules due to weather, operational constraints or force majeure</li>
            <li>Update our rate card daily based on market conditions</li>
          </ul>

          <h2>3. User Responsibilities</h2>
          <ul>
            <li>Provide accurate information about your scrap type and quantity when booking</li>
            <li>Ensure scrap is accessible and reasonably segregated at the time of pickup</li>
            <li>Be present or arrange for an authorised adult to be present during pickup</li>
            <li>Not misrepresent the quality, quantity or composition of scrap offered</li>
          </ul>

          <h2>4. Payment</h2>
          <p>Payment is made at the time of pickup based on verified weight (using calibrated electronic scales) and the day's published rate. Rates are subject to change without prior notice as they reflect live commodity markets.</p>

          <h2>5. Limitation of Liability</h2>
          <p>ScrapCenter's liability is limited to the value of the transaction. We are not liable for indirect, incidental or consequential damages. We are not responsible for any inaccuracies in rate estimates provided prior to actual weighing.</p>

          <h2>6. Intellectual Property</h2>
          <p>All content on this website and our app — including logos, copy, design and software — is owned by ScrapCenter Recycling Private Limited and protected under applicable intellectual property laws. Unauthorised use is prohibited.</p>

          <h2>7. Dispute Resolution</h2>
          <p>Any disputes shall first be addressed through our customer support at {site.email}. Unresolved disputes shall be subject to the jurisdiction of courts in Pune, Maharashtra, India.</p>

          <h2>8. Changes to Terms</h2>
          <p>We may revise these terms at any time. Continued use of our services after changes constitutes acceptance of the updated terms.</p>

          <h2>9. Contact</h2>
          <p>Questions about these terms? Write to us at {site.email} or call {site.phone}.</p>
        </div>
      </div>
    </section>
  )
}
