// The site's media conditions, in one place, for both the styles and the
// scripts. Only two numbers are chosen here, where the layout changes: every
// width condition below is derived from them, so a breakpoint moves with one
// edit and the CSS and the JavaScript cannot drift apart.
//
// In CSS each condition is a custom media query named after its key in
// kebab-case (`phone` -> `@media (--phone)`, `tabletUp` -> `(--tablet-up)`).
// postcss.config.mjs defines them from this file at build time, and
// postcss-custom-media expands them to the plain queries the browser reads.
// In scripts, import MEDIA and pass the string to matchMedia.
//
// A plain .mjs module rather than TypeScript so the PostCSS config, which
// Node loads directly, can import it too.

/** Where the layout changes, in CSS pixels: the first width of each range. */
export const BREAKPOINTS = Object.freeze({
  /** From here up the layout is no longer the phone column. */
  tablet: 640,
  /** From here up the desktop layout applies. */
  desktop: 1024,
});

export const MEDIA = Object.freeze({
  /** Below the tablet breakpoint: the phone layout. */
  phone: `(max-width: ${BREAKPOINTS.tablet - 1}px)`,
  /** The tablet breakpoint and up. */
  tabletUp: `(min-width: ${BREAKPOINTS.tablet}px)`,
  /** Below the desktop breakpoint. */
  belowDesktop: `(max-width: ${BREAKPOINTS.desktop - 1}px)`,
  /** The desktop breakpoint and up. */
  desktopUp: `(min-width: ${BREAKPOINTS.desktop}px)`,
  /** A fine pointer that can hover: where hover states and zooms apply. */
  hover: '(hover: hover) and (pointer: fine)',
  /** No hover at all: touch screens. */
  noHover: '(hover: none)',
  /** The reader has asked for less motion. */
  reducedMotion: '(prefers-reduced-motion: reduce)',
});

/** `tabletUp` -> `tablet-up`: the custom media name used in CSS. */
export const customMediaName = (key) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
