module.exports = {
  mode: "jit",

  theme: {
    extend: {
      colors: {
        primary: "#036BFB",
        secondary: "#0D6F7D",
        primaryLight: "#fdf7f6",
        light: "#fff",
        dark: "#151F26",
        semiDark: "#737373",
      },
      backgroundImage: {
        primaryGradient: "var(--primary-gradient)",
      },
    },

    fontFamily: {
      display: ["IBMPlexSansArabic", "sans-serif"],
      body: ["IBMPlexSansArabic", "sans-serif"],
    },

    screens: {
      sm: "480px",
      md: "768px",
      lg: "976px",
      xl: "1300px",
    },

    container: {
      center: true,
      padding: "15px",
    },
  },

  variants: {},

  plugins: [
    // require('tailwindcss-logical'),
    // require('tailwindcss-dark-mode')()
  ],

  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./nuxt.config.{js,ts}",
  ],
};
