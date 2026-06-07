import { tokens, colorTokens, spacingTokens, radiusTokens } from '@blueprint-ui/core';

describe('design tokens', () => {
  it('exposes the brand primary color', () => {
    expect(colorTokens.primary).toBe('#2563eb');
  });

  it('has a 0–9 spacing scale', () => {
    expect(Object.keys(spacingTokens).length).toBe(10);
    expect(spacingTokens[3]).toBe('16px');
  });

  it('includes a full radius token', () => {
    expect(radiusTokens.full).toBe('9999px');
  });

  it('aggregates all token groups', () => {
    expect(tokens.color).toBe(colorTokens);
    expect(tokens.spacing).toBe(spacingTokens);
  });
});
