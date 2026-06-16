# ScrapCenter — Doorstep Scrap Collection Website

A high-performance, animated website for **ScrapCenter**, Pune's digital kabadiwala platform. Built with React, GSAP, and Lenis for smooth scroll and rich animations.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the App](#running-the-app)
- [Project Structure](#project-structure)
- [Pages & Routes](#pages--routes)
- [Features Implemented](#features-implemented)
- [GSAP Animations](#gsap-animations)
- [Fonts](#fonts)
- [Images](#images)
- [Contact Form Setup (Formspree)](#contact-form-setup-formspree)
- [Build for Production](#build-for-production)

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| Vite | 8 | Build tool (uses Rolldown bundler) |
| GSAP | 3.15 | All animations |
| Lenis | 1.3 | Smooth scroll synced with GSAP |
| React Router DOM | 7 | Client-side routing |
| CSS Modules | — | Scoped component styles |
| Google Fonts | — | Barlow Condensed, Manrope, DM Mono, Inter |

---

## Prerequisites

Make sure you have the following installed on your machine:

- **Node.js** v18 or higher — [nodejs.org](https://nodejs.org)
- **npm** v9 or higher (comes with Node.js)

Check your versions:

```bash
node -v
npm -v
```

---

## Installation

1. Clone or download the project folder.

2. Open a terminal and navigate to the project directory:

```bash
cd /path/to/scrap
```

3. Install all dependencies:

```bash
npm install
```

This installs:
- `gsap` — animation library
- `lenis` — smooth scroll
- `react` + `react-dom` — UI framework
- `react-router-dom` — routing
- `vite` + plugins — build tooling

---

## Running the App

### Development (with hot reload)

```bash
npm run dev
```

Opens at `http://localhost:5173`

### Production Preview

```bash
npm run build
npm run preview
```

---

## Project Structure

```
scrap/
├── public/
│   └── images/              # All local images served by Vite
├── images/                  # Source/original images (team adds here, then copy to public/images)
├── src/
│   ├── main.jsx             # App entry — GSAP + Lenis initialisation
│   ├── App.jsx              # Router + lazy routes + page transitions
│   ├── styles/
│   │   ├── variables.css    # Design tokens (colors, fonts, spacing, radius)
│   │   ├── reset.css        # CSS reset
│   │   └── base.css         # Global typography, buttons, utility classes
│   ├── data/
│   │   ├── content.js       # Site-wide text (hero slides, stats, news, clients)
│   │   ├── services.js      # 9 service definitions
│   │   └── categories.js    # 5 category definitions
│   ├── hooks/
│   │   ├── useScrollAnimation.js   # ScrollTrigger fade + slide-up
│   │   ├── useCounterAnimation.js  # Animated number counters
│   │   ├── useMagneticButton.js    # Magnetic hover effect on buttons
│   │   ├── useParallax.js          # Parallax background on scroll
│   │   └── usePinnedSection.js     # Pinned scroll sections
│   ├── components/
│   │   ├── common/
│   │   │   ├── Header/          # Fixed nav with dropdowns, mobile hamburger
│   │   │   ├── Footer/          # 4-column footer
│   │   │   ├── Breadcrumb/
│   │   │   ├── Newsletter/      # Email signup with shake animation on error
│   │   │   ├── PageTransition/  # Full-screen curtain on route change
│   │   │   ├── SectionTitle/
│   │   │   └── MagneticButton/
│   │   ├── home/
│   │   │   ├── HeroSlider/      # 3-slide carousel with prev/next arrows + dots
│   │   │   ├── StepsSection/    # Pinned "How It Works" steps
│   │   │   ├── CompanyIntro/
│   │   │   ├── ServicesGrid/
│   │   │   ├── StatsSection/    # Animated counters
│   │   │   ├── ClientLogos/     # Infinite CSS marquee
│   │   │   ├── NewsSection/
│   │   │   └── CTASection/
│   │   ├── services/
│   │   │   └── ServicePageTemplate.jsx   # Single template for all 9 services
│   │   └── categories/
│   │       └── CategoryPageTemplate.jsx  # Single template for all 5 categories
│   └── pages/
│       ├── Home.jsx
│       ├── About.jsx
│       ├── Contact.jsx
│       ├── OurIndustry.jsx
│       ├── OurClients.jsx
│       ├── PrivacyPolicy.jsx
│       ├── TermsOfService.jsx
│       ├── NotFound.jsx
│       ├── services/ServicePage.jsx      # Reads :slug, renders template
│       └── categories/CategoryPage.jsx  # Reads :slug, renders template
└── index.html
```

---

## Pages & Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About Us |
| `/contact` | Contact Us |
| `/our-industry` | Industries We Serve |
| `/clients` | Our Clients |
| `/privacy-policy` | Privacy Policy |
| `/terms` | Terms & Conditions |
| `/services/:slug` | Service page (9 services, one template) |
| `/categories/:slug` | Category page (5 categories, one template) |
| `*` | 404 Not Found |

All routes except Home are **lazy-loaded** using `React.lazy()` for faster initial load.

### Service slugs
`door-to-door`, `packaging`, `construction`, `it-companies`, `college`, `printing`, `society-redevelopment`, `bank-office`, `vehicle`

### Category slugs
`metals`, `paper`, `plastic`, `old-cloths`, `mixed-waste`

---

## Features Implemented

### Hero Carousel
- 3 slides using local images (`image1.png`, `image10.jpg`, `image15.png`)
- **Prev / Next arrow buttons** on left and right sides
- **Dot navigation** at the bottom
- Auto-advances every 5.5 seconds
- Timer resets when manually navigated
- Headline text is uppercase with word spacing for impact

### Smooth Scroll (Lenis)
- Lenis provides buttery smooth scrolling on all pages
- Synced directly with GSAP's ticker so ScrollTrigger works perfectly alongside smooth scroll

### Page Transitions
- A full-screen green curtain animates in and out on every route change
- No loading spinner needed — the transition covers the Suspense fallback

### Animated Stats Section
- Numbers count up from 0 to their target value when scrolled into view
- Fires once using ScrollTrigger `once: true`
- Example: 20k+ Happy Customers, 50k+ Metric Tonnes Recycled

### Infinite Logo Marquee
- Client logos scroll horizontally in a seamless, endless loop
- Built with pure CSS animation — no JavaScript required

### Magnetic Buttons
- CTA buttons follow the cursor with an elastic snap-back on mouse leave
- Applied to all primary action buttons across the site

### Scroll Reveal Animations
- Every section fades and slides up as it enters the viewport
- Supports staggered child animations (service cards, news cards, logo cards)

### Contact Form (Formspree)
- Form data is submitted via `fetch` to Formspree
- Shows loading state ("Sending…") while request is in flight
- Shows success message on delivery
- Shows error message if network fails
- See [Contact Form Setup](#contact-form-setup-formspree) below to activate

### Header
- Fixed navbar that changes background on scroll
- Dropdown menus for **Services** (9 items) and **Categories** (5 items)
- Mobile hamburger menu with GSAP slide-in animation

### Parametric Routing
- All 9 service pages share **one single template** (`ServicePageTemplate.jsx`)
- All 5 category pages share **one single template** (`CategoryPageTemplate.jsx`)
- Data is loaded by slug from `services.js` and `categories.js` — no duplicate page files

### Footer
- 4-column layout: Brand info, Services, Categories + Company links, Contact details
- Links to Privacy Policy and Terms & Conditions

---

## GSAP Animations

GSAP is initialised in `src/main.jsx` before React mounts. **The order of these lines is critical** — do not change it:

```js
gsap.registerPlugin(ScrollTrigger)

const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((time) => lenis.raf(time * 1000))
gsap.ticker.lagSmoothing(0)
gsap.defaults({ ease: 'power3.out', duration: 0.8 })
```

| Animation | Where used |
|---|---|
| Word split text reveal (`yPercent`) | Hero carousel headlines |
| Ken Burns background scale | Hero carousel slide backgrounds |
| Fade + slide-up on scroll | Every section on every page |
| Animated counters | Stats section on home page |
| Magnetic cursor follow | All primary CTA buttons |
| Elastic snap-back | Magnetic button on mouse leave |
| Page curtain transition | Every route change |
| Shake on invalid submit | Contact form, Newsletter form |
| Mobile menu slide-in | Header hamburger |

---

## Fonts

Loaded from Google Fonts — no npm installation needed. The `<link>` is already in `index.html`.

| Font | Used for |
|---|---|
| **Barlow Condensed** | All headings (h1–h4) — bold, condensed display text |
| **Manrope** | Body text, buttons, navigation, paragraphs |
| **DM Mono** | Monospace elements, code, stats |
| **Inter** | Fallback if others fail to load |

Font variables are defined in `src/styles/variables.css`:

```css
--font-heading: 'Barlow Condensed', 'Inter', system-ui, sans-serif;
--font-sans:    'Manrope', 'Inter', system-ui, -apple-system, sans-serif;
--font-mono:    'DM Mono', 'Courier New', monospace;
```

---

## Images

All images used by the website live in `public/images/` and are referenced in code as `/images/filename.ext`.

The `images/` folder at the project root is the **team's source folder** — original files are stored here and named `image1`, `image2`, … `image19`.

### To add a new image to the website:
1. Place the file in `public/images/`
2. Reference it in the appropriate data file:
   - Hero slides → `src/data/content.js` (`heroSlides` array)
   - Service pages → `src/data/services.js`
   - Category pages → `src/data/categories.js`
   - Other pages → directly in the page JSX file

---

## Contact Form Setup (Formspree)

The contact form is wired up to **Formspree** — a free service that emails you every form submission. **It will not work until you complete these steps:**

### Steps to activate:

1. Go to [formspree.io](https://formspree.io) and create a free account
2. Click **New Form**, give it a name like "ScrapCenter Contact"
3. Copy your form ID from the endpoint URL — it looks like `xpwzabcd`
4. Open `src/pages/Contact.jsx` and find line 13:

```js
const FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORM_ID'
```

5. Replace `YOUR_FORM_ID` with your actual ID:

```js
const FORMSPREE_URL = 'https://formspree.io/f/xpwzabcd'
```

6. Save and redeploy — submissions will now arrive in your inbox

> **Free plan limit:** 50 submissions per month. Upgrade on Formspree if you need more.

---

## Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder. The build automatically splits code into optimised chunks:

| Chunk | Contents |
|---|---|
| `vendor-react` | React + React DOM + React Router |
| `vendor-gsap` | GSAP |
| `vendor-lenis` | Lenis |

Deploy the `dist/` folder to any static hosting platform:

- **Netlify** (recommended)
- **Vercel**
- **GitHub Pages**
- Any Apache / Nginx server

### Important: React Router redirect rule

Because the app uses `BrowserRouter`, the server must redirect all URLs to `index.html`. Without this, refreshing a page like `/about` will return a 404.

**Netlify** — add a file at `public/_redirects`:
```
/*  /index.html  200
```

**Vercel** — add to `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**Nginx** — add to your server block:
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```
