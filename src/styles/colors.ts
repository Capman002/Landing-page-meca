// OKLCH Color System - IFC Green Theme
// Cores perceptualmente uniformes usando OKLCH

export const colors = {
  // Primary Green (IFC)
  primary: {
    DEFAULT: "oklch(65% 0.2 145)",
    light: "oklch(75% 0.2 145)",
    dark: "oklch(55% 0.22 145)",
    muted: "oklch(65% 0.2 145 / 0.5)",
  },

  // Accent
  accent: {
    light: "oklch(85% 0.15 145)",
    subtle: "oklch(90% 0.1 145)",
  },

  // Neutral (Zinc tones in OKLCH)
  neutral: {
    900: "oklch(15% 0.01 0)",
    800: "oklch(20% 0.01 0)",
    700: "oklch(30% 0.01 0)",
    600: "oklch(40% 0.01 0)",
    500: "oklch(50% 0.01 0)",
    400: "oklch(60% 0.01 0)",
    300: "oklch(70% 0.01 0)",
    200: "oklch(80% 0.01 0)",
    100: "oklch(90% 0.01 0)",
  },

  // Status
  status: {
    online: "oklch(75% 0.2 145)",
    offline: "oklch(60% 0.2 25)",
  },
} as const;

// CSS Variables for global usage
export const cssVariables = `
  :root {
    --color-primary: oklch(65% 0.2 145);
    --color-primary-light: oklch(75% 0.2 145);
    --color-primary-dark: oklch(55% 0.22 145);
    --color-primary-muted: oklch(65% 0.2 145 / 0.5);
    --color-accent-light: oklch(85% 0.15 145);
    --color-accent-subtle: oklch(90% 0.1 145);
  }
`;
