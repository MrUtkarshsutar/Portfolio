/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090b10",
        coal: "#11141c",
        panel: "#171b25",
        line: "rgba(255, 255, 255, 0.1)",
        cyan: {
          glow: "#00f2fe",
        },
        emerald: {
          glow: "#39ff14",
        },
        amber: {
          glow: "#ffb86c",
        },
        violet: {
          glow: "#8b5cf6",
        },
      },
      fontFamily: {
        sans: ["Outfit", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["Fira Code", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        glass: "0 18px 48px rgba(0, 0, 0, 0.32)",
        cyan: "0 0 28px rgba(0, 242, 254, 0.22)",
        emerald: "0 0 22px rgba(57, 255, 20, 0.18)",
      },
    },
  },
  plugins: [],
};
