/**
 * Pumpkin theme
 *
 * Matcha's build with Hearth's soul. Take one of Astryx's own themes - Matcha -
 * for its whole feel (pill buttons, big page-radius cards, compact spacing, its
 * motion and elevation) and give it Hearth's warm identity: terracotta on cream
 * paper, Bona Nova serif headings over a Geist body. Pumpkin, not Hearth,
 * because it is the same warm character wearing Matcha's shape.
 *
 *   from Hearth : every --color-* token + the full type system (fonts + scale)
 *   from Matcha : radius, spacing, motion, elevation, component shapes, icons,
 *                 status/categorical palette - everything that is not color
 *                 identity or typography
 *
 * Authored as a runtime theme: `extends` matchaTheme for the complete Matcha
 * token set, then overrides only color and typography. The consumer must load
 * Bona Nova + Geist (already in app/layout.tsx).
 *
 * Every color is a [light, dark] tuple -> compiled to CSS light-dark().
 */

import {defineTheme} from '@astryxdesign/core/theme';
import {matchaTheme} from '@astryxdesign/theme-matcha';

export const pumpkinTheme = defineTheme({
  name: 'pumpkin',
  extends: matchaTheme,

  // Typography lifted wholesale from Hearth: Bona Nova (serif) for
  // headings/display, Geist (sans) for body + UI, Geist Mono for code, on a
  // 16 / 1.2 scale. This replaces Matcha's Playwrite-based type entirely.
  typography: {
    scale: {base: 16, ratio: 1.2},
    body: {
      family: 'Geist',
      fallbacks: 'system-ui, -apple-system, "Segoe UI", sans-serif',
    },
    heading: {
      family: 'Bona Nova',
      fallbacks: 'Georgia, "Times New Roman", serif',
      weight: 'normal',
      weights: {1: 'bold', 2: 'bold', 3: 'bold'},
    },
    code: {
      family: 'Geist Mono',
      fallbacks: 'ui-monospace, "SF Mono", Menlo, monospace',
    },
  },

  tokens: {
    // ---- Color identity: lifted from Hearth --------------------------------
    // Accent: lively burnt-orange. White on-accent text is ~3.4:1 - a
    // deliberate look-over-AA choice carried over from Hearth.
    '--color-accent': ['#e86a26', '#ec7a37'],
    '--color-on-accent': ['#ffffff', '#2a1305'],
    '--color-accent-muted': ['#ffe9db', '#3a2213'],
    '--color-text-accent': ['#c85410', '#ff9e68'],
    '--color-icon-accent': ['#e86a26', '#ff9e68'],

    // Backgrounds: cream paper by day, warm near-black by night (replaces
    // Matcha's olive surfaces).
    '--color-background-body': ['#fff6f0', '#15100d'],
    '--color-background-surface': ['#ffffff', '#242221'],
    '--color-background-card': ['#fefdfc', '#211b17'],
    '--color-background-popover': ['#ffffff', '#2b2928'],
    '--color-background-muted': ['#f4efe9', '#1a1615'],

    // Text + icons: warm gray-brown ramp.
    '--color-text-primary': ['#241f1c', '#f0edec'],
    '--color-text-secondary': ['#68615d', '#bab2ae'],
    '--color-text-disabled': ['#a89f99', '#746c67'],
    '--color-icon-primary': ['#241f1c', '#f0edec'],
    '--color-icon-secondary': ['#68615d', '#bab2ae'],
    '--color-icon-disabled': ['#a89f99', '#746c67'],

    // Borders + the unfilled slider/progress rail: warm neutral, no blue.
    '--color-border': ['#efe9e3', '#3d3937'],
    '--color-border-emphasized': ['#e2dbd4', '#4c4744'],
    '--color-track': ['#dcd2c9', '#4a443f'],

    // Error: Hearth's warm-toned danger.
    '--color-error': ['#b3261e', '#ff8a80'],
    '--color-on-error': ['#ffffff', '#2a0d0a'],

    // Selection insets: Matcha ships these in its olive accent, which would
    // glow green on a terracotta surface. Re-tint to Pumpkin's accent. (The
    // success/warning/error insets stay Matcha's - they are status, not brand.)
    '--shadow-inset-hover': 'inset 0 0 0 2px light-dark(#e86a2640, #ec7a3740)',
    '--shadow-inset-selected':
      'inset 0 0 0 2px light-dark(#e86a2680, #ec7a3780)',
  },
});

export default pumpkinTheme;
