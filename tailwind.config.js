const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

// Theme tokens are owned by the host (care_fe), so the plugin follows its light/dark theme.
const scale = (resolve) =>
  Object.fromEntries(STEPS.map((step) => [step, resolve(step)]));

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  safelist: [
    "bg-green-500",
    "bg-yellow-500",
    "bg-red-500",
    "bg-gray-400",
    "bg-gray-500",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Figtree", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        "soft-background": "var(--soft-background)",
        "muted-background": "var(--muted-background)",
        "strong-background": "var(--strong-background)",
        foreground: "var(--foreground)",
        "muted-foreground": "var(--muted-foreground)",
        "soft-foreground": "var(--soft-foreground)",
        "placeholder-foreground": "var(--placeholder-foreground)",
        "disabled-foreground": "var(--disabled-foreground)",
        "inverse-foreground": "var(--inverse-foreground)",
        muted: "var(--muted)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          ...scale((step) => `var(--primary-${step})`),
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          ...scale((step) => `var(--color-neutral-${step})`),
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        "soft-border": "var(--soft-border)",
        "strong-border": "var(--strong-border)",
        "stronger-border": "var(--stronger-border)",
        input: "var(--input)",
        ring: "var(--ring)",
        danger: scale((step) => `var(--color-red-${step})`),
        warning: scale((step) => `var(--color-amber-${step})`),
        alert: scale((step) => `var(--color-violet-${step})`),
      },
      scale: {
        25: "0.25",
        175: "1.75",
        200: "2",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontSize: {
        "7xl": "5rem",
      },
      width: {
        "80mm": "80mm",
      },
      height: {
        "170mm": "170mm",
      },
      keyframes: {
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
      },
      animation: {
        "caret-blink": "caret-blink 1.25s ease-out infinite",
      },
    },
  },
  content: ["./src/**/*.{html,md,js,jsx,ts,tsx}", "./index.html"],
};
