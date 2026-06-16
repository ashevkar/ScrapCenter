import HeroSlider from '../components/home/HeroSlider/HeroSlider'
import StepsSection from '../components/home/StepsSection/StepsSection'
import CompanyIntro from '../components/home/CompanyIntro/CompanyIntro'
import ServicesGrid from '../components/home/ServicesGrid/ServicesGrid'
import StatsSection from '../components/home/StatsSection/StatsSection'
import ClientLogos from '../components/home/ClientLogos/ClientLogos'
import NewsSection from '../components/home/NewsSection/NewsSection'
import CTASection from '../components/home/CTASection/CTASection'
import Newsletter from '../components/common/Newsletter/Newsletter'

export default function Home() {
  return (
    <>
      <HeroSlider />
      <StepsSection />
      <CompanyIntro />
      <ServicesGrid />
      <StatsSection />
      <ClientLogos />
      <NewsSection />
      <CTASection />
      <Newsletter />
    </>
  )
}
