// Colour from a CSS variable holding space-separated RGB channels,
// so Tailwind opacity modifiers like border-ink/10 still work.
const c = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Every colour is a CSS variable (see src/index.css) so the site can
        // switch to a dark palette when the reader's device is in dark mode.
        // Neutrals
        paper: c("paper"),   // page background
        raised: c("raised"), // small surfaces that sit above the page (pills, select)
        ink: { DEFAULT: c("ink"), soft: c("ink-soft"), faint: c("ink-faint") },
        rule: { DEFAULT: c("rule"), strong: c("rule-strong") },
        band: c("band"),
        footer: c("footer"),
        "on-accent": c("on-accent"), // text on a solid theme colour button
        // Theme colours: one per part of Sheridan's world. `DEFAULT` is the
        // strong tone for text and marks, `tint` is the soft fill behind it.
        money: { DEFAULT: c("money"), tint: c("money-tint"), hover: c("money-hover") }, // Owly, households
        run: { DEFAULT: c("run"), tint: c("run-tint"), mark: c("run-mark") },          // Run With Run Club
        biz: { DEFAULT: c("biz"), tint: c("biz-tint") },                               // Nurture, business
        impact: { DEFAULT: c("impact"), tint: c("impact-tint") },                      // charity, conservation
      },
      fontFamily: {
        serif: ['"Source Serif 4"', "Georgia", "serif"],
        sans: ['"Instrument Sans"', '"Helvetica Neue"', "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
}
