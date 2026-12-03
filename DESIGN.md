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
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "13px"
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

<!-- impeccable:design-map -->
Name: IDM Creative Space
Colors: primary: primary #092344; secondary: secondary #ffd21e; neutral: canvas #ffffff
Fonts: Manrope (display, h2, h3, body, body-sm, caption); Source Serif 4 (editorial)
Spacing: card-pad 28px, section-y 96px
Radius: card 28px, hero-card 32px, pill 9999px
North Star: "Sunlit Editorial Studio" — Airy pastel canvas with Deep Navy and Sunburst Gold ink.
Don't:
- Don't stack cards upward with negative margins or freeze marquees on container hover.
Do:
- Do preserve `48px+` clearance above podium phones and drive marquees via `SmoothMarquee`.
Full: .impeccable/design-full.md (read a section when you need its detail)
