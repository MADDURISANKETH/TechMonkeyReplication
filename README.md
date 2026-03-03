# TechMonkeys — Digital Agency Website

> Official website replication of [techmonkey.space](https://techmonkey.space) — a UAE-based digital agency specialising in web design, mobile app development, branding, and CRM solutions.

---

## 🚀 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| [React](https://react.dev/) | 18 | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | 5 | Type safety |
| [Vite](https://vitejs.dev/) | 7 | Build tool & dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 3 | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | 12 | Animations & transitions |
| [Lucide React](https://lucide.dev/) | — | Icon set |

---

## 📁 Project Structure

```
app/
├── public/
│   └── images/                  # Static image assets (hero, project mockups, avatars)
├── src/
│   ├── components/
│   │   ├── ConnectModal.tsx      # Contact / enquiry modal
│   │   ├── Navigation.tsx        # Floating side navigation
│   │   ├── ProjectCard.tsx       # Portfolio project card
│   │   ├── ServiceCard.tsx       # Services grid card
│   │   ├── StatsCounter.tsx      # Animated number counter
│   │   └── TestimonialCard.tsx   # Client testimonial card
│   ├── sections/
│   │   ├── HeroSection.tsx       # Full-screen hero with CTA
│   │   ├── ServicesSection.tsx   # Services (3-col grid + CRM block)
│   │   ├── PortfolioSection.tsx  # Portfolio projects + stats
│   │   ├── TestimonialsSection.tsx # Auto-scrolling client reviews
│   │   └── Footer.tsx            # Footer with contact & links
│   ├── App.tsx                   # Root component + modal state
│   ├── index.css                 # Global styles & Tailwind directives
│   └── main.tsx                  # React entry point
├── index.html
├── tailwind.config.js
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm v9 or later

### Installation

```bash
# Clone the repository
git clone <repo-url>

# Navigate into the app directory
cd app

# Install dependencies
npm install
```

### Development

```bash
npm run dev
# → http://localhost:5173
```

### Production Build

```bash
npm run build
```

Build output is written to `dist/`.

---

## 📄 Pages & Sections

| Section | Description |
|---------|-------------|
| **Hero** | Full-screen background with headline, "Connect Now" CTA, and tagline |
| **Services** | Tailored Solutions — Web, Mobile, Branding in a 3-column grid; CRM as a featured band |
| **Portfolio** | 4 client projects (Sartawi, Pacific Pearl, Fixnex, Sharevan) with stats (45+ clients, 78+ projects, 4+ countries) |
| **Testimonials** | Infinite-scroll carousel of 3 client reviews |
| **Footer** | Contact info, quick links, WhatsApp QR, legal links |

---

## ✨ Key Features

- **Connect Modal** — Triggered from "Connect Now" (hero) and "Get In Touch" (footer) with Name, Email, Phone fields and a success animation
- **Floating Navigation** — Appears after scrolling past the hero; highlights the active section
- **Infinite Testimonials Carousel** — CSS/Framer Motion auto-scroll, paused on hover
- **Scroll-aware Animations** — All sections animate in using `whileInView` with `motion` components
- **Responsive Design** — Mobile-first, fluid from 320px to 4K

---

## 🌐 Live Reference

The live site this replication is based on: **[techmonkey.space](https://techmonkey.space)**

---

## 📬 Contact

**TechMonkeys**  
📞 +971 50 390 0886  
📧 support@techmonkey.space  
📍 VUNE0650, Compass Building, Al Hulaia Industrial Zone-FZ, Ras Al Khaimah, UAE
