/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1a2e4f",
          light: "#243d68",
          dark: "#112040",
        },
        farm: {
          green: "#1b5e20",
          "green-light": "#2e7d32",
          "green-pale": "#e8f5e9",
          gold: "#f9a825",
          cream: "#faf7f0",
          earth: "#5d4037",
        },
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'DM Sans'", "sans-serif"],
        telugu: ["'Noto Sans Telugu'", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.4s ease-out",
        "bounce-soft": "bounceSoft 0.3s ease-out",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        slideUp: { "0%": { opacity: 0, transform: "translateY(20px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
        bounceSoft: { "0%": { transform: "scale(1)" }, "50%": { transform: "scale(1.08)" }, "100%": { transform: "scale(1)" } },
      },
      boxShadow: {
        card: "0 4px 20px rgba(26,46,79,0.1)",
        "card-hover": "0 8px 30px rgba(26,46,79,0.18)",
      },
    },
  },
  plugins: [],
};
