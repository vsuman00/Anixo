# Anixo - Modern Digital Agency Website

A high-performance, visually stunning website built for Anixo, a digital agency focused on building market leaders. This project features a modern dark aesthetic with glassmorphism effects, smooth animations, and a responsive design.

## 🚀 Features

- **Modern UI/UX**: Dark theme with vibrant coral accents and glassmorphism effects.
- **Smooth Animations**: Powered by Framer Motion for scroll-triggered reveals and interactive elements.
- **Smooth Scrolling**: Integrated Lenis for a premium scrolling experience.
- **Responsive Design**: Fully optimized for all devices from mobile to desktop.
- **Performance Optimized**: Built on Next.js 14 for speed and SEO.
- **Interactive Elements**: Custom accordions, carousels, and hover effects.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Scrolling**: [Lenis](https://lenis.studio/)
- **Utils**: [clsx](https://github.com/lukeed/clsx) & [tailwind-merge](https://github.com/dcastil/tailwind-merge)

## 🏁 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd website
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

### Environment Variables

Create a `.env` file in the root directory and add the following variables:

```env
# Contact Information
NEXT_PUBLIC_WHATSAPP_NUMBER=7760779474
NEXT_PUBLIC_CAL_COM_USERNAME=vaibhav-suman
```

### Running the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

```
website/
├── app/                 # Next.js App Router pages and layouts
│   ├── globals.css      # Global styles and Tailwind directives
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/          # React components
│   ├── layout/          # Layout components (Navbar, Footer)
│   ├── sections/        # Page sections (Hero, Services, etc.)
│   └── ui/              # Reusable UI components (Button, Card, etc.)
├── lib/                 # Utilities and constants
│   ├── constants.ts     # Site-wide constants and data
│   └── utils.ts         # Helper functions
└── public/              # Static assets
```

## 🎨 Customization

### Colors

The color palette is defined in `app/globals.css` and `tailwind.config.ts`. The primary accent color is a vibrant coral (`#FF6B6B`).

### Content

Most static content (text, links, services list) can be updated in `lib/constants.ts`.

## 📄 License

This project is for personal use.
