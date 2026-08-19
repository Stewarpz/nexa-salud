/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111313",
        paper: "#F4F2ED",
        surface: "#FFFFFF",
        muted: "#DAD7D0",
        primary: {
          DEFAULT: "#0C5E67",
          dark: "#073E45",
          light: "#177E8A",
        },
        accent: {
          DEFAULT: "#A6D7CE",
          light: "#D5F0EB",
        },
        critical: "#A53636",
      },
      fontFamily: {
        sans: ["Instrument Sans", "Inter", "sans-serif"],
        serif: ["DM Serif Display", "Fraunces", "serif"],
      },
      borderRadius: {
        small: "12px",
        medium: "20px",
        pill: "999px",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(17, 19, 19, 0.06)",
        card: "0 4px 20px -2px rgba(17, 19, 19, 0.05)",
        cardHover: "0 12px 30px -4px rgba(12, 94, 103, 0.12)",
      },
    },
  },
  plugins: [],
}
