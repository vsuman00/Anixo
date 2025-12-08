# Anixo - Digital Agency Website

## Overview
This is a modern digital agency website for Anixo, built with Next.js 16 and featuring a dark aesthetic with glassmorphism effects and smooth animations. The site showcases services, testimonials, and includes interactive elements for lead generation.

## Technology Stack
- **Framework**: Next.js 16.0.7 (App Router with Turbopack)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion 12
- **Icons**: Lucide React
- **Smooth Scrolling**: Lenis
- **Forms**: React Hook Form

## Project Structure
```
/app                    - Next.js App Router pages
  /contact             - Contact page
  /globals.css         - Global styles
  /layout.tsx          - Root layout
  /page.tsx            - Home page
/components            - React components
  /animations          - Animation wrappers (FadeIn, SlideIn, etc.)
  /layout              - Layout components (Navbar, Footer)
  /sections            - Page sections (Hero, Services, etc.)
  /ui                  - Reusable UI components
/lib                   - Utilities and constants
/public                - Static assets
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
- Imported from GitHub repository
- Installed all npm dependencies
- Configured Next.js to run on port 5000 with host 0.0.0.0
- Added allowed dev origins for Replit proxy compatibility
- Set up environment variables in Replit
- Configured deployment settings for production
- Verified application runs successfully with all sections rendering

## Key Features
- Responsive design optimized for all devices
- Dark theme with vibrant coral accents (#FF6B6B)
- Glassmorphism UI effects
- Smooth scroll animations
- Interactive FAQ accordion
- Testimonials carousel
- Service showcase
- Contact integration (WhatsApp, Cal.com)
