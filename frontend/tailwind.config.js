/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0B5FA8", // primary button blue
          dark: "#08477E",
          light: "#1976D2", // header wordmark blue
          sky: "#E8F1FB", // pale panel background
        },
        mint: {
          DEFAULT: "#16A34A",
          soft: "#E4F7EC",
        },
        ink: {
          DEFAULT: "#1A2433",
          soft: "#5B6B7F",
          faint: "#94A3B8",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 10px rgba(15, 40, 80, 0.06)",
        floating: "0 12px 30px rgba(11, 95, 168, 0.18)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
