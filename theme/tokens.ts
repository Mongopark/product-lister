/**
 * Editorial / brutalist design tokens.
 * Sharp edges, off-white surfaces, deep contrasting ink, electric accents.
 */

export const palette = {
  // Off-whites
  bone: '#F2EEE3',
  paper: '#E8E2D2',
  fog: '#D8D2C2',

  // Inks
  ink: '#0E0E10',
  graphite: '#1C1C20',
  charcoal: '#2A2A2F',
  ash: '#6B6B72',
  smoke: '#9A9A9F',

  // Accents
  lime: '#C7F050',
  coral: '#FF5A36',
  cobalt: '#2540FF',
  amber: '#FFB23F',

  // Status
  danger: '#E63946',
};

export type ThemeMode = 'light' | 'dark';

export type ThemeColors = {
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  ink: string;
  inkSoft: string;
  inkMuted: string;
  accent: string;
  accentInk: string;
  hot: string;
  hotInk: string;
  shadow: string;
};

export const themes: Record<ThemeMode, ThemeColors> = {
  light: {
    bg: palette.bone,
    surface: '#FFFDF6',
    surfaceAlt: palette.paper,
    border: palette.ink,
    ink: palette.ink,
    inkSoft: palette.charcoal,
    inkMuted: palette.ash,
    accent: palette.lime,
    accentInk: palette.ink,
    hot: palette.coral,
    hotInk: '#FFFDF6',
    shadow: palette.ink,
  },
  dark: {
    bg: '#0B0B0D',
    surface: palette.graphite,
    surfaceAlt: palette.charcoal,
    border: palette.bone,
    ink: palette.bone,
    inkSoft: '#E2DCC9',
    inkMuted: palette.smoke,
    accent: palette.lime,
    accentInk: palette.ink,
    hot: palette.coral,
    hotInk: palette.ink,
    shadow: '#000000',
  },
};

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const type = {
  display: { fontSize: 40, lineHeight: 42, letterSpacing: -1.5 },
  h1: { fontSize: 30, lineHeight: 32, letterSpacing: -1 },
  h2: { fontSize: 22, lineHeight: 26, letterSpacing: -0.4 },
  h3: { fontSize: 18, lineHeight: 22, letterSpacing: -0.2 },
  body: { fontSize: 14, lineHeight: 20 },
  small: { fontSize: 12, lineHeight: 16, letterSpacing: 0.2 },
  micro: { fontSize: 10, lineHeight: 14, letterSpacing: 1.4 },
};

export const radii = {
  none: 0,
  hair: 2,
};

export const borders = {
  hair: 1,
  thin: 1.5,
  bold: 2,
  heavy: 3,
};
