/**
 * Blueprint UI — Design Tokens (type-safe source of truth)
 *
 * These TS objects mirror the CSS custom properties emitted in
 * `styles/_tokens.scss`. Components reference the CSS vars (`--bp-*`) so
 * themes can change at runtime; this file exists for type-safe programmatic
 * access (theme builder, docs tables, tests).
 */

export const colorTokens = {
  primary: '#2563eb',
  secondary: '#64748b',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  background: '#ffffff',
  surface: '#f8fafc',
  border: '#e2e8f0',
  text: '#0f172a',
} as const;

export const spacingTokens = {
  0: '0',
  1: '4px',
  2: '8px',
  3: '16px',
  4: '24px',
  5: '32px',
  6: '48px',
  7: '64px',
  8: '80px',
  9: '96px',
} as const;

export const radiusTokens = {
  xs: '2px',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  full: '9999px',
} as const;

export const fontSizeTokens = {
  display: '3.5rem',
  h1: '2.5rem',
  h2: '2rem',
  h3: '1.5rem',
  h4: '1.25rem',
  h5: '1.125rem',
  h6: '1rem',
  bodyLg: '1.125rem',
  body: '1rem',
  caption: '0.875rem',
  label: '0.8125rem',
  code: '0.875rem',
} as const;

export const fontWeightTokens = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

export const shadowTokens = {
  sm: '0 1px 2px 0 rgba(15, 23, 42, 0.06)',
  md: '0 4px 12px -2px rgba(15, 23, 42, 0.10)',
  lg: '0 12px 32px -8px rgba(15, 23, 42, 0.16)',
} as const;

export const tokens = {
  color: colorTokens,
  spacing: spacingTokens,
  radius: radiusTokens,
  fontSize: fontSizeTokens,
  fontWeight: fontWeightTokens,
  shadow: shadowTokens,
} as const;

export type ColorToken = keyof typeof colorTokens;
export type SpacingToken = keyof typeof spacingTokens;
export type RadiusToken = keyof typeof radiusTokens;
export type FontSizeToken = keyof typeof fontSizeTokens;
export type BlueprintTokens = typeof tokens;
