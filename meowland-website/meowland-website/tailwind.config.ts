import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        meow: {
          bg: "#100f13",
          panel: "#19171d",
          panel2: "#211e26",
          amber: "#d99a52",
          brown: "#814300",
          muted: "#aaa1ad",
        },
      },
      boxShadow: {
        glow: "0 0 80px rgba(217,154,82,.12)",
      },
    },
  },
  plugins: [],
};
export default config;
