/**
 * Authoritative design tokens for CMOS.
 * Claude Design handoff: prefer these values over bundle manifest conflicts.
 * @see CLAUDE.md — Design System
 */
export const designTokens = {
  colors: {
    primary: "#2563EB", // blue-600
    primaryForeground: "#FFFFFF",
  },
  fonts: {
    sans: 'var(--font-sans), "Pretendard Variable", Pretendard, system-ui, sans-serif',
    mono: 'var(--font-geist-mono), ui-monospace, monospace',
  },
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
  },
  touchTargetMinPx: 44,
  radius: "0.625rem",
} as const;

export type DesignTokens = typeof designTokens;
