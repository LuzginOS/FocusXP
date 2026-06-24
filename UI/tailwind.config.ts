import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        focus: {
          50: "#f0f7ff",
          100: "#dff0ff",
          500: "#3578e5",
          600: "#255fcb",
          900: "#15315f",
        },
        xp: {
          100: "#fff3bf",
          400: "#f7c948",
          700: "#9a6a00",
        },
      },
      boxShadow: {
        soft: "0 12px 40px rgba(21, 49, 95, 0.08)",
        pixel: "5px 5px 0 rgba(92, 64, 35, 0.22)",
        "pixel-sm": "3px 3px 0 rgba(92, 64, 35, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
