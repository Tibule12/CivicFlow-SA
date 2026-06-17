import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#f7f8fb",
        foreground: "#172033",
        card: {
          DEFAULT: "#ffffff",
          foreground: "#172033",
        },
        popover: {
          DEFAULT: "#ffffff",
          foreground: "#172033",
        },
        primary: {
          DEFAULT: "#0d6b5f",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#e8eef6",
          foreground: "#22304a",
        },
        muted: {
          DEFAULT: "#edf1f6",
          foreground: "#627086",
        },
        accent: {
          DEFAULT: "#d9f1e9",
          foreground: "#0b4f46",
        },
        destructive: {
          DEFAULT: "#b42318",
          foreground: "#ffffff",
        },
        border: "#dbe2ec",
        input: "#dbe2ec",
        ring: "#0d6b5f",
      },
      borderRadius: {
        lg: "0.5rem",
        md: "0.375rem",
        sm: "0.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
