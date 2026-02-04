/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Fira Sans", "Segoe UI", "sans-serif"],
        mono: ["Fira Code", "monospace"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        admin: {
          primary: "hsl(var(--admin-primary))",
          "primary-soft": "hsl(var(--admin-primary-soft))",
          secondary: "hsl(var(--admin-secondary))",
          accent: "hsl(var(--admin-accent))",
          success: "hsl(var(--admin-success))",
          bg: "hsl(var(--admin-bg))",
          "bg-elevated": "hsl(var(--admin-bg-elevated))",
          "border-subtle": "hsl(var(--admin-border-subtle))",
          "border-strong": "hsl(var(--admin-border-strong))",
          fg: "hsl(var(--admin-fg))",
          "fg-muted": "hsl(var(--admin-fg-muted))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 4px)",
        sm: "calc(var(--radius) - 8px)",
      },
      boxShadow: {
        luxury: "0 30px 60px rgba(12, 10, 9, 0.12)",
        "luxury-soft": "0 18px 40px rgba(12, 10, 9, 0.08)",
      },
    },
  },
  plugins: [],
};
