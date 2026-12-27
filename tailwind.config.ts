import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.tsx", "./components/**/*.tsx"], theme: { extend: {
  colors: { bg: "color-mix(in srgb, var(--bg) calc(<alpha-value> * 100%), transparent)", fg: "var(--fg)", mute: "var(--mute)", card: "var(--card)", line: "var(--line)", red: "#C63031", blush: "#FFF5F4" },
  fontFamily: { sans: ["var(--latin)", "var(--deva)", "sans-serif"] } } } } satisfies Config;
