import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Anton", "Impact", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#0a0620",
        cream: "#fffaf0",
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        learnshare: {
          primary: "#0a4df0",
          "primary-content": "#ffffff",
          secondary: "#c9c6ff",
          accent: "#c6ff6b",
          neutral: "#0a0620",
          "base-100": "#ffffff",
          "base-200": "#fffaf0",
          "base-content": "#0a0620",
        },
      },
    ],
  },
};
