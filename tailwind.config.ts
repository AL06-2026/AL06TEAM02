import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1276B1",
        "primary-dark": "#0D5E8E",
        accent: "#DFFE17",
        success: "#0A7B52",
        warning: "#B25E09",
        danger: "#D92D20",
        ink: "#101828",
        "ink-soft": "#344054",
        muted: "#667085",
        line: "#EAECF0",
        "line-strong": "#D6DAE1",
        surface: "#FFFFFF",
        page: "#F7F8FA",
        "primary-soft": "#EDF6FB",
        "accent-soft": "#F6FDD4",
        "success-soft": "#E9F9F1",
        "warning-soft": "#FEF6E7",
        "danger-soft": "#FEF0EF",
      },
      borderRadius: {
        sm: "8px",
        md: "14px",
        lg: "20px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,24,40,.04), 0 1px 3px rgba(16,24,40,.03)",
        hover: "0 4px 8px -2px rgba(16,24,40,.06), 0 12px 24px -8px rgba(16,24,40,.10)",
        modal: "0 8px 16px -4px rgba(16,24,40,.08), 0 24px 48px -12px rgba(16,24,40,.18)",
      },
      zIndex: {
        dropdown: "30",
        sticky: "40",
        drawer: "50",
        modal: "60",
        toast: "70",
      },
      fontFamily: {
        sans: ["Pretendard Variable", "Noto Sans KR", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(.16,1,.3,1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up .28s cubic-bezier(.16,1,.3,1) both",
        "fade-in": "fade-in .2s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
