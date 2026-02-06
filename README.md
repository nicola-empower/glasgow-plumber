# Glasgow Plumbing Solutions

A modern, premium single-page application for a Glasgow-based plumbing company, showcasing services with smooth animations and an immersive user experience.

## 🚀 Features

- **Premium Design**: Dark neon aesthetic with glassmorphism effects
- **Smooth Animations**: GSAP-powered scroll animations and transitions
- **Service Showcase**: Heating, Drainage, Gas, and Plumbing services
- **Interactive Elements**: Animated testimonials, stats counter, and service cards
- **Legal Modals**: Privacy Policy and Terms of Service modals
- **Responsive**: Mobile-friendly design (mobile nav in progress)
- **SEO Ready**: Meta tags and favicon included

## 🛠️ Tech Stack

- **React 19** with TypeScript
- **Vite** for fast development and building
- **GSAP** (GreenSock) for animations
- **Lucide React** for icons
- **CSS Modules** with custom properties

## 📦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server runs at `http://localhost:5173/`

## 📁 Project Structure

```
app/
├── src/
│   ├── App.tsx              # Main application component
│   ├── index.css            # Global styles and design tokens
│   ├── main.tsx             # Application entry point
│   └── components/
│       ├── LegalModals.tsx  # Privacy & Terms modals
│       ├── MobileNav.tsx    # Mobile navigation (WIP)
│       ├── StatsSection.tsx # Animated statistics
│       └── TestimonialsSection.tsx
├── public/                  # Static assets (images, favicon)
└── dist/                    # Production build output
```

## 🎨 Customization

### Editing Content

All page content is in `src/App.tsx`:

- **Services** (lines 18-51): Edit service descriptions, CTAs, and microcopy
- **Hero Section**: Main headline and tagline
- **Testimonials**: Customer reviews and ratings
- **Contact Info**: Phone numbers, email, service areas

### Styling

Design tokens are defined in `src/index.css`:

```css
--royal: #0a0e27;        /* Deep navy background */
--neon: #00d9ff;         /* Bright cyan accent */
--offwhite: #f4f6fb;     /* Text color */
```

## 🚧 Known Issues

- Mobile navigation hamburger menu needs implementation
- Some GSAP type definitions use `any` for compatibility
- Images in `/public` need to be added for services

## 📝 License

Private project - All rights reserved

## 🔗 Credits

Built by **Nicola Berry | Empower Digital Solutions**  
Website: [empowerdigitalsolutions.co.uk](https://empowerdigitalsolutions.co.uk)
