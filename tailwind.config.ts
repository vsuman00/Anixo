import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#3B82F6",
          hover: "#2563EB",
          active: "#1D4ED8",
          light: "#DBEAFE",
          dark: "#1E40AF",
        },
        primary: {
          DEFAULT: "#0F172A",
          hover: "#1E293B",
        },
        gray: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
          950: "#020617",
        },
        blue: {
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#1E40AF",
          900: "#1E3A8A",
          950: "#172554",
        },
        success: {
          DEFAULT: "#22C55E",
          light: "#DCFCE7",
          border: "#86EFAC",
        },
        error: {
          DEFAULT: "#EF4444",
          light: "#FEE2E2",
          border: "#FCA5A5",
        },
        warning: {
          DEFAULT: "#F59E0B",
          light: "#FEF3C7",
          border: "#FCD34D",
        },
        info: {
          DEFAULT: "#3B82F6",
          light: "#DBEAFE",
          border: "#93C5FD",
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        border: "var(--border)",
        glass: {
          DEFAULT: "var(--glass-bg)",
          light: "var(--glass-bg-light)",
          border: "var(--glass-border)",
        },
      },
      boxShadow: {
        sm: "0 2px 8px rgba(0, 0, 0, 0.06)",
        md: "0 4px 20px rgba(0, 0, 0, 0.10)",
        lg: "0 12px 40px rgba(0, 0, 0, 0.15)",
        xl: "0 20px 60px rgba(0, 0, 0, 0.20)",
        glow: "0 0 30px rgba(59, 130, 246, 0.3)",
        "glow-hover": "0 0 40px rgba(59, 130, 246, 0.5)",
        "glow-lg": "0 0 60px rgba(59, 130, 246, 0.4)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.1)",
        "glass-lg": "0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
        "glass-dark": "0 8px 32px rgba(0, 0, 0, 0.4)",
        "glass-dark-lg": "0 8px 32px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
      },
      backdropBlur: {
        xs: "2px",
        glass: "20px",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 30px rgba(59, 130, 246, 0.3)" },
          "50%": { boxShadow: "0 0 50px rgba(59, 130, 246, 0.5)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
