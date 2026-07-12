/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        customBg: "#F8FAFC",
        customBorder: "#E2E8F0",
        primaryText: "#0F172A",
        secondaryText: "#64748B",
        primaryAccent: "#2563EB",
        success: "#10B981",
        warning: "#F59E0B",
        error: "#EF4444",
        info: "#8B5CF6",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      borderRadius: {
        'card': '12px',
      },
      boxShadow: {
        'subtle': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.025)',
      }
    },
  },
  plugins: [],
}
