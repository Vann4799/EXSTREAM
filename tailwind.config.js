/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "aurora-blue": "#7DF9FF",
        "cyber-violet": "#9B5CFF",
        "neon-pink": "#FF4FD8",
        "midnight-void": "#070B14",
        "glass-white": "rgba(255,255,255,0.65)",
        "glass-dark": "rgba(7, 11, 20, 0.7)",
      },
      backgroundImage: {
        'aurora-gradient': 'linear-gradient(135deg, #070B14 0%, #1a1f35 100%)',
      },
      animation: {
        "aurora-flow": "aurora 15s ease infinite",
        "float": "float 6s ease-in-out infinite",
        "ripple": "ripple 0.6s linear",
      },
      keyframes: {
        aurora: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        ripple: {
          "0%": { transform: "scale(0)", opacity: "1" },
          "100%": { transform: "scale(4)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
}
