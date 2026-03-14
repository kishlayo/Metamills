/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#edfdfa",
          100: "#d3f8f1",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
        },
        ai: {
          400: "#4f7cff",
          500: "#3b82f6",
          600: "#2563eb",
        },
      },
      boxShadow: {
        soft: "0 8px 32px rgba(15, 23, 42, 0.18)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        heading: ["Poppins", "Inter", "sans-serif"],
      },
      backgroundImage: {
        "grid-slate":
          "radial-gradient(circle at 1px 1px, rgba(100,116,139,0.25) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
