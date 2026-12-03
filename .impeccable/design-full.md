---
name: IDM Creative Space
description: Editorial light-canvas marketing site for an Indian social media growth studio in Deep Navy and Sunburst Gold.
colors:
  primary: "#092344"
  primary-royal: "#132c68"
  secondary: "#ffd21e"
  accent-warm: "#f2b705"
  canvas: "#ffffff"
  warm-surface: "#f7f5ef"
  text-muted: "#526074"
  text-subtle: "#5b6a7e"
  tint-mint: "#cfe8da"
  tint-peach: "#f9dcc4"
  tint-sky: "#d3e7f2"
  tint-lavender: "#dcd6f4"
  tint-sun: "#fff6cf"
  success-text: "#20593b"
  error-text: "#991b1b"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "66px"
    fontWeight: 600
    lineHeight: 1.03
  h2:
    fontFamily: "Manrope, sans-serif"
    fontSize: "52px"
    fontWeight: 600
    lineHeight: 1.06
  h3:
    fontFamily: "Manrope, sans-serif"
    fontSize: "24px"
    fontWeight: 600
  editorial:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontStyle: "italic"
    fontSize: "19px"
    fontWeight: 400
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Manrope, sans-serif"
    fontSize: "13.5px"
    fontWeight: 500
  caption:
    fontFamily: "Manrope, sans-serif"
    fontSize: "12px"
    fontWeight: 500
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "13px"
    fontWeight: 500
rounded:
  card: "28px"
  hero-card: "32px"
  pill: "9999px"
spacing:
  card-pad: "28px"
  section-y: "96px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.primary}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
---

# Design System: IDM Creative Space

## Overview

**Creative North Star: "Sunlit Editorial Studio"** — Airy pastel canvas with Deep Navy and Sunburst Gold ink.

## Colors

Deep Navy (`#092344`) grounds type, phone bezels, and dark reports; Sunburst Gold (`#ffd21e`) marks highlights over white and warm sand.

## Typography

`Manrope` for UI/display, `Source Serif 4` italic for editorial emphasis, and `JetBrains Mono` (`tabular-nums`) for INR figures.

## Layout

Centered `1120px` containers with `48px+` clearance above elevated podium phones.

## Elevation & Depth

Soft navy shadows, 1px hairlines, and downward-stacked card layers.

## Shapes

Concentric radii (`28px` outer, `12px` pad, `16px` inner; `42px` bezels around `32px` screens).

## Components

- **Buttons:** Beveled Navy (`.idm-btn-navy`) and Gold (`.idm-btn-gold`) pills with `scale(0.96)` press.
- **SmoothMarquee:** GPU `requestAnimationFrame` ticker with `0.2x` hover deceleration.
- **Stacked Deck:** Auto-advancing, swipeable 3-layer downward deck.

## Do's and Don'ts

- **Do** preserve `48px+` clearance above podium phones and drive marquees via `SmoothMarquee`.
- **Don't** stack cards upward with negative margins or freeze marquees on container hover.
