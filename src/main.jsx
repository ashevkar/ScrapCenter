import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import App from './App.jsx'
import './styles/variables.css'
import './styles/reset.css'
import './styles/base.css'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

// Init smooth scroll
const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })

// Sync Lenis with ScrollTrigger
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((time) => lenis.raf(time * 1000))
gsap.ticker.lagSmoothing(0)

// GSAP defaults
gsap.defaults({ ease: 'power3.out', duration: 0.8 })

createRoot(document.getElementById('root')).render(<App />)
