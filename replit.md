# Anixo - Digital Agency Website

## Overview
This is a modern digital agency website for Anixo, built with Next.js 16 and featuring a **minimalistic + glassmorphism aesthetic** with blue gradient color schemes. The site showcases services, testimonials, and includes interactive elements for lead generation.

## Design System

### Color Palette
- **Primary Accent**: Blue (#3B82F6) with variations from #1D4ED8 to #93C5FD
- **Light Theme**: White & soft blue gradients (#F8FAFC to #DBEAFE)
- **Dark Theme**: Deep navy & blue gradients (#030712 to #172554)

### Theme Support
The website supports both light and dark themes using `next-themes`:
- Default theme: Dark
- System preference detection enabled
- Theme toggle in the Navbar
- Smooth transitions between themes

### Glassmorphism Effects
- `.glass` - Standard glass effect with backdrop blur
- `.glass-card` - Card-specific glass with shadows
- `.glass-light` - Lighter glass for subtle elements
- `.image-glass` - Glass container for images

## Technology Stack
- **Framework**: Next.js 16.0.7 (App Router with Turbopack)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 with custom CSS variables
- **Animations**: Framer Motion 12
- **Icons**: Lucide React
- **Smooth Scrolling**: Lenis
- **Forms**: React Hook Form
- **Theming**: next-themes

## Project Structure
```
/app                    - Next.js App Router pages
  /contact             - Contact page
  /globals.css         - Global styles with theme variables
  /layout.tsx          - Root layout with ThemeProvider
  /page.tsx            - Home page
/components            - React components
  /animations          - Animation wrappers (FadeIn, SlideIn, etc.)
  /layout              - Layout components (Navbar, Footer)
  /sections            - Page sections (Hero, Services, etc.)
  /ui                  - Reusable UI components (Button, Card, etc.)
  /ThemeProvider.tsx   - Theme context provider
/lib                   - Utilities and constants
/public                - Static assets
  /images              - Generated images (hero-tech.png, testimonials, etc.)
```

## Environment Variables
The following environment variables are configured:
- `NEXT_PUBLIC_WHATSAPP_NUMBER` - WhatsApp contact number (7760779474)
- `NEXT_PUBLIC_CAL_COM_USERNAME` - Cal.com username for booking (vaibhav-suman)

## Development Setup
The project is configured to run in the Replit environment:
- Development server runs on port 5000
- Host is set to 0.0.0.0 to allow Replit proxy access
- Next.js config includes allowed dev origins for Replit domains

## Running the Application
The development server is configured as a workflow:
- Command: `npm run dev`
- Port: 5000
- Output: webview

## Deployment Configuration
The project is configured for autoscale deployment:
- Build command: `npm run build`
- Start command: `npm run start`
- Deployment target: autoscale (stateless website)

## Recent Changes (December 8, 2024)

### Major Redesign
- Implemented complete theme system with light/dark mode support
- Redesigned color palette from coral (#FF6B6B) to blue gradient system
- Added comprehensive CSS variables for theme-aware styling
- Created glassmorphism effects throughout the UI

### Component Updates
- **Navbar**: Theme toggle button, glassmorphism background
- **HeroSection**: Centered layout with animated background orbs, generated tech image
- **ServicesSection**: Blue-themed service cards with glass effects
- **BenefitsSection**: Glass cards with hover effects
- **ProcessSection**: Process timeline with glass containers
- **TestimonialsSection**: Carousel with generated portrait images
- **ComparisonSection**: Green/red contrast cards for comparison
- **FAQSection**: Accordion with glass styling
- **CTASection**: Glass card with gradient background image
- **Footer**: Simplified glass-themed footer

### Generated Images
- `/images/hero-tech.png` - Abstract 3D technology visualization
- `/images/testimonial-1.png` - Professional woman portrait
- `/images/testimonial-2.png` - Professional man portrait
- `/images/cta-bg.png` - Modern office background

## Key Features
- Responsive design optimized for all devices
- Light theme with white & blue gradients
- Dark theme with black & blue gradients
- Theme toggle with system preference detection
- Glassmorphism UI effects with backdrop blur
- Smooth scroll animations
- Interactive FAQ accordion
- Testimonials carousel with portraits
- Service showcase with icons
- Contact integration (WhatsApp, Cal.com)

## CSS Classes

### Theme-aware Colors
- `text-foreground` - Primary text color (adapts to theme)
- `text-muted-foreground` - Secondary text color
- `bg-background` - Page background
- `bg-card` - Card backgrounds
- `text-gradient` - Blue gradient text effect
- `shadow-glow` - Blue glow effect

### Glass Effects
- `glass` - Standard glass panel
- `glass-card` - Card with glass effect and shadow
- `glass-light` - Subtle glass effect
- `image-glass` - Glass container for images
