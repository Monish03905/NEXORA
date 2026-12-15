---
name: "Nexora Spatial Commerce"
description: "A 3D realistic, futuristic AI voice-search e-commerce design system built for high-clarity product discovery and conversion."
---

## Overview

Nexora is a universal AI-powered e-commerce search engine that transforms natural voice descriptions into instant, predicted 3D product matches. The interface blends **tactile 3D spatial realism** with **high-clarity modern commerce**—giving shoppers the effortless trust of familiar marketplaces alongside an unmistakably futuristic, responsive voice-first engine.

The visual language pairs crisp alabaster studio surfaces with hyper-realistic 3D product stages, floating glassmorphic AI HUD overlays, and high-contrast electric cobalt and amber-coral conversion accents.

## Colors

The palette anchors on a deep electric cobalt primary (`#0037B0`) that signals AI intelligence and trust, supported by cool slate-tinted studio surfaces (`#FAF8FF` to `#FFFFFF`) that let realistic 3D product renders pop with maximum clarity. Warm burnt-amber tertiary tones (`#7F2500` / `#A73400`) drive high-intent purchase actions and deal highlights, while emerald-teal (`#0F766E`) communicates verified stock, AI match confidence, and fast delivery.

```yaml
colors:
  success: "#0F766E"
  on-success: "#FFFFFF"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  light:
    primary: "#0037B0"
    on-primary: "#FFFFFF"
    primary-container: "#1D4ED8"
    on-primary-container: "#CAD3FF"
    secondary: "#4D5B94"
    on-secondary: "#FFFFFF"
    secondary-container: "#B0BEFE"
    on-secondary-container: "#3D4C83"
    tertiary: "#7F2500"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#A73400"
    on-tertiary-container: "#FFC9B7"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF8FF"
    on-background: "#1A1B23"
    surface: "#FAF8FF"
    surface-dim: "#D9D9E5"
    surface-bright: "#FAF8FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F2FE"
    surface-container: "#EDEDF9"
    surface-container-high: "#E8E7F3"
    surface-container-highest: "#E2E1ED"
    on-surface: "#1A1B23"
    surface-variant: "#E0E1F4"
    on-surface-variant: "#434655"
    outline: "#747686"
    outline-variant: "#C4C5D7"
    inverse-surface: "#2E3039"
    inverse-on-surface: "#F0F0FB"
    inverse-primary: "#B7C4FF"
  dark:
    primary: "#B7C4FF"
    on-primary: "#002682"
    primary-container: "#1D4ED8"
    on-primary-container: "#CAD3FF"
    secondary: "#B7C4FF"
    on-secondary: "#1D2C63"
    secondary-container: "#35437B"
    on-secondary-container: "#A4B2F1"
    tertiary: "#FFB59C"
    on-tertiary: "#5C1900"
    tertiary-container: "#A73400"
    on-tertiary-container: "#FFC9B7"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#11131B"
    on-background: "#E2E1ED"
    surface: "#11131B"
    surface-dim: "#11131B"
    surface-bright: "#373942"
    surface-container-lowest: "#0C0E16"
    surface-container-low: "#1A1B23"
    surface-container: "#1E1F27"
    surface-container-high: "#282932"
    surface-container-highest: "#33343D"
    on-surface: "#E2E1ED"
    surface-variant: "#434655"
    on-surface-variant: "#C4C5D7"
    outline: "#8E90A0"
    outline-variant: "#434655"
    inverse-surface: "#E2E1ED"
    inverse-on-surface: "#2E3039"
    inverse-primary: "#2151DA"
```

## Typography

**Space Grotesk** leads all display, headline, and product title roles with geometric futuristic precision. **Ubuntu** handles body descriptions, AI reasoning summaries, and dense specification tables for effortless scannability. **Space Mono** is reserved for AI match confidence scores, SKU codes, dimensions, and live voice-token readouts.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 54px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Space Grotesk"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Ubuntu"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Ubuntu"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Ubuntu"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Space Grotesk"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Space Grotesk"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Space Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Space Mono"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0.4px
```

## Layout & Spacing

Nexora uses a **Fixed-Max-Width Spatial Grid** (`1360px` max container on desktop, fluid `16px`–`24px` gutters on tablet and mobile) built on a strict `4px` / `8px` spatial scale. Product stages and AI voice command docks receive generous breathing room (`32px`–`48px` section rhythm), while catalog cards maintain crisp `16px`–`24px` internal padding so 3D product imagery remains the dominant focal point.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 32px
```

## Elevation & Depth

Depth is achieved through **Tonal Layering** combined with **Soft Spatial Ambient Shadows** and **Translucent Glassmorphic AI Overlays**. Base canvas sits at `surface` (`#FAF8FF`), interactive product pedestals lift to `surface-container-lowest` (`#FFFFFF`) with diffused cool-slate ambient shadows (`0 18px 40px -12px rgba(26, 27, 35, 0.08)`), and floating AI HUD bars (voice command capsule, 3D orbit controls, and sticky buy bar) use frosted glass (`bg-light-surface-container-lowest/85 backdrop-blur-md`) with crisp `1px` `outline-variant` hairlines.

## Shapes

Shapes balance futuristic precision with tactile approachability: `24px` (`xl`) radii for 3D product stage pedestals and the hero Voice AI Command Dock, `16px` (`lg`) for product cards, `12px` (`md`) for buttons and filter panels, and `full` (`9999px`) for voice waveform pills, confidence badges, and color swatches.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel immediate, physical, and weightless. Hovering a 3D product card lifts the stage gently along the Z-axis (`translateY(-4px)`) over `150ms`, while voice command parsing pills and AI prediction cards decelerate smoothly into place (`250ms` `cubic-bezier(0.2, 0, 0, 1)`). Respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Intelligent, direct, and helpful—like an expert personal shopper who understands intent immediately. Avoid hype or filler ("Reimagine", "Revolutionary").
- **Capitalisation:** Sentence case for headings, AI reasoning summaries, and filter labels; concise Title Case for product names and navigation links.
- **Terminology:** Always use **Voice Search**, **AI Match**, **3D View**, and **Buy Now** consistently across all screens.
- **Action labels:** Clear verb-object phrases (`Add to Cart`, `Buy Now`, `Inspect in 3D`, `Speak to Search`).
- **Numbers & prices:** Always use `tabular-nums`, currency symbols (`$249.00`), and percentage match scores (`98% AI Match`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
