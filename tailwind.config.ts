import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors
        accent: {
          DEFAULT: "#FF6B6B",
          hover: "#FF5757",
          active: "#FF4040",
          light: "#FFE5E5",
          dark: "#CC5555",
        },
        primary: {
          DEFAULT: "#000000",
          hover: "#1A1A1A",
        },
        // Neutral Grays
        gray: {
          50: "#F8F9FA",
          100: "#F5F5F5",
          200: "#E0E0E0",
          300: "#BDBDBD",
          400: "#9E9E9E",
          500: "#757575",
          600: "#666666",
          700: "#424242",
          800: "#2D2D2D",
          900: "#1A1A1A",
        },
        // Semantic Colors
        success: {
          DEFAULT: "#4CAF50",
          light: "#E8F5E9",
          border: "#81C784",
        },
        error: {
          DEFAULT: "#F44336",
          light: "#FFEBEE",
          border: "#E57373",
        },
        warning: {
          DEFAULT: "#FF9800",
          light: "#FFF3E0",
          border: "#FFB74D",
        },
        info: {
          DEFAULT: "#2196F3",
          light: "#E3F2FD",
          border: "#64B5F6",
        },
        // Theme colors (HSL format for shadcn compatibility)
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        border: "hsl(var(--border))",
        // Glass colors
        glass: {
          DEFAULT: "rgba(255, 255, 255, 0.05)",
          light: "rgba(255, 255, 255, 0.08)",
          border: "rgba(255, 255, 255, 0.1)",
        },
      },
      boxShadow: {
        sm: "0 2px 8px rgba(0, 0, 0, 0.06)",
        md: "0 4px 20px rgba(0, 0, 0, 0.10)",
        lg: "0 12px 40px rgba(0, 0, 0, 0.15)",
        xl: "0 20px 60px rgba(0, 0, 0, 0.20)",
        glow: "0 0 30px rgba(255, 107, 107, 0.3)",
        "glow-hover": "0 0 40px rgba(255, 107, 107, 0.4)",
        "glow-lg": "0 0 60px rgba(255, 107, 107, 0.5)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.3)",
        "glass-lg":
          "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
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
          "0%, 100%": { boxShadow: "0 0 30px rgba(255, 107, 107, 0.3)" },
          "50%": { boxShadow: "0 0 50px rgba(255, 107, 107, 0.5)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
