import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/common/Header/Header'
import Footer from './components/common/Footer/Footer'
import PageTransition from './components/common/PageTransition/PageTransition'
import Home from './pages/Home'

// Lazy-loaded pages
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const OurIndustry = lazy(() => import('./pages/OurIndustry'))
const OurClients = lazy(() => import('./pages/OurClients'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const TermsOfService = lazy(() => import('./pages/TermsOfService'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Service page template (parametric routing)
const ServicePage = lazy(() => import('./pages/services/ServicePage'))
const CategoryPage = lazy(() => import('./pages/categories/CategoryPage'))

function Layout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div style={{ minHeight: '100vh', background: '#030712' }} />}>
        <PageTransition>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/our-industry" element={<OurIndustry />} />
              <Route path="/clients" element={<OurClients />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/services/:slug" element={<ServicePage />} />
              <Route path="/categories/:slug" element={<CategoryPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </PageTransition>
      </Suspense>
    </BrowserRouter>
  )
}
