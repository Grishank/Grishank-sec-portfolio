/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#08090B",
        surface: "#10141D",
        surface2: "#141924",
        cyan: {
          DEFAULT: "#22D3EE",
          dim: "#0E7490",
        },
        blue: {
          DEFAULT: "#3B82F6",
        },
        emerald: {
          DEFAULT: "#10B981",
        },
        threat: {
          DEFAULT: "#F43F5E",
        },
        violet: {
          DEFAULT: "#8B5CF6",
        },
        ink: {
          100: "#E7ECF3",
          300: "#AAB4C4",
          500: "#71798A",
          700: "#454C58",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(34,211,238,0.45)",
        "glow-red": "0 0 40px -8px rgba(244,63,94,0.5)",
      },
      backgroundImage: {
        grid:
          "linear-gradient(rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "44px 44px",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        flicker: {
          "0%, 100%": { opacity: 1 },
          "92%": { opacity: 1 },
          "93%": { opacity: 0.6 },
          "94%": { opacity: 1 },
          "96%": { opacity: 0.7 },
          "97%": { opacity: 1 },
        },
        pulseDot: {
          "0%, 100%": { opacity: 1, transform: "scale(1)" },
          "50%": { opacity: 0.5, transform: "scale(1.4)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        scan: "scan 3.5s linear infinite",
        flicker: "flicker 6s linear infinite",
        pulseDot: "pulseDot 2s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};
