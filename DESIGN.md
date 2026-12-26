---
version: alpha
name: Mahoor Caspian Editorial
description: Editorial premium design system for Mahoor Food, an Iranian food trading and export house. Navy-and-ivory publication surfaces, serif display type, monospace annotations, one gold body action per view, and RFQ-led B2B conversion in LTR and RTL.
colors:
  primary: "#0B192C"
  primary-soft: "#13263F"
  primary-line: "#243A57"
  ink: "#1E2022"
  ink-soft: "#43484D"
  ink-muted: "#5E6570"
  accent: "#D4AF37"
  accent-hover: "#C39B2B"
  accent-pressed: "#B08A22"
  accent-wash: "#F7EFD8"
  secondary: "#4A6B53"
  sage-tint: "#E7EEE6"
  neutral: "#FAF9F6"
  surface: "#FFFDF9"
  surface-stone: "#F1EDE4"
  hairline: "#E2E8F0"
  border-interactive: "#7E8A97"
  on-primary: "#FAF9F6"
  on-primary-muted: "#B9C2CE"
  error: "#B3261E"
  error-wash: "#FBEAE7"
  success: "#2F6B45"
  success-wash: "#E8F1EA"
typography:
  display-xl:
    fontFamily: "Cormorant Garamond, Amiri, Georgia, serif"
    fontSize: 88px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: -0.02em
  display-lg:
    fontFamily: "Cormorant Garamond, Amiri, Georgia, serif"
    fontSize: 64px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: "Cormorant Garamond, Amiri, Georgia, serif"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.015em
  headline-md:
    fontFamily: "Cormorant Garamond, Amiri, Georgia, serif"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: "Cormorant Garamond, Amiri, Georgia, serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0em
  stat-display:
    fontFamily: "Cormorant Garamond, Amiri, Georgia, serif"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: -0.01em
  wordmark:
    fontFamily: "Cormorant Garamond, Amiri, Georgia, serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: 0.08em
  body-lg:
    fontFamily: "Plus Jakarta Sans, IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  body-md:
    fontFamily: "Plus Jakarta Sans, IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  body-sm:
    fontFamily: "Plus Jakarta Sans, IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0.01em
  label-ui:
    fontFamily: "Plus Jakarta Sans, IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.02em
  label-field:
    fontFamily: "Plus Jakarta Sans, IBM Plex Sans Arabic, Inter, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.02em
  eyebrow:
    fontFamily: "JetBrains Mono, IBM Plex Sans Arabic, ui-monospace, Menlo, monospace"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.1em
  chip:
    fontFamily: "JetBrains Mono, IBM Plex Sans Arabic, ui-monospace, Menlo, monospace"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.08em
  spec-label:
    fontFamily: "JetBrains Mono, IBM Plex Sans Arabic, ui-monospace, Menlo, monospace"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.08em
  spec-value:
    fontFamily: "JetBrains Mono, IBM Plex Sans Arabic, ui-monospace, Menlo, monospace"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.04em
    fontFeature: '"tnum" 1'
rounded:
  none: 0px
  xs: 2px
  sm: 4px
  md: 8px
  lg: 12px
  full: 9999px
spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-6: 24px
  space-8: 32px
  space-12: 48px
  space-16: 64px
  space-24: 96px
  space-32: 128px
  touch-target: 44px
  control-height: 48px
  container: 1280px
  container-wide: 1440px
  gutter-desktop: 40px
  gutter-tablet: 24px
  gutter-phone: 16px
  section-desktop: 128px
  section-tablet: 80px
  section-phone: 56px
  header-height: 84px
  grid-columns: 12
  grid-gap: 24px
components:
  # --- Buttons -------------------------------------------------------------
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.sm}"
    padding: "{spacing.space-6}"
    height: "{spacing.control-height}"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.primary}"
  button-primary-active:
    backgroundColor: "{colors.accent-pressed}"
    textColor: "{colors.primary}"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.sm}"
    padding: "{spacing.space-6}"
    height: "{spacing.control-height}"
  button-outline-light-hover:
    backgroundColor: "rgba(250,249,246,0.10)"
    textColor: "{colors.on-primary}"
  button-outline-dark:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.sm}"
    padding: "{spacing.space-6}"
    height: "{spacing.control-height}"
  button-outline-dark-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  button-text-link:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.label-ui}"
    padding: "{spacing.space-2}"
    height: "{spacing.touch-target}"
  button-text-link-dark:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    typography: "{typography.label-ui}"
    padding: "{spacing.space-2}"
    height: "{spacing.touch-target}"
  button-text-link-dark-hover:
    textColor: "#E6C55A"
  # --- Header, navigation, footer -----------------------------------------
  site-header:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    height: "{spacing.header-height}"
    padding: "{spacing.space-6}"
  site-header-transparent:
    backgroundColor: "transparent"
    textColor: "{colors.on-primary}"
  wordmark:
    textColor: "{colors.on-primary}"
    typography: "{typography.wordmark}"
  tagline:
    textColor: "{colors.on-primary-muted}"
    typography: "{typography.chip}"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-ui}"
    padding: "{spacing.space-3}"
    height: "{spacing.touch-target}"
  nav-link-hover:
    textColor: "{colors.accent}"
  nav-dropdown:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "{spacing.space-2}"
  nav-dropdown-item:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label-ui}"
    padding: "{spacing.space-3}"
    height: "{spacing.touch-target}"
  nav-dropdown-item-hover:
    backgroundColor: "{colors.surface-stone}"
    textColor: "{colors.primary}"
  nav-dropdown-meta:
    textColor: "{colors.ink-muted}"
    typography: "{typography.chip}"
  language-pill:
    backgroundColor: "transparent"
    textColor: "{colors.on-primary}"
    typography: "{typography.chip}"
    rounded: "{rounded.full}"
    padding: "{spacing.space-3}"
    height: "{spacing.touch-target}"
  language-pill-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary}"
    typography: "{typography.chip}"
    rounded: "{rounded.full}"
    padding: "{spacing.space-3}"
    height: "{spacing.touch-target}"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    size: "{spacing.touch-target}"
  icon-button-hover:
    backgroundColor: "rgba(250,249,246,0.10)"
    textColor: "{colors.on-primary}"
  icon-button-dark:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    size: "{spacing.touch-target}"
  icon-button-dark-hover:
    backgroundColor: "{colors.surface-stone}"
    textColor: "{colors.primary}"
  mobile-menu-drawer:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    padding: "{spacing.space-6}"
  drawer-link:
    backgroundColor: "transparent"
    textColor: "{colors.on-primary}"
    typography: "{typography.headline-md}"
    padding: "{spacing.space-2}"
    height: "{spacing.space-16}"
  drawer-link-hover:
    textColor: "{colors.accent}"
  site-footer:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    padding: "{spacing.space-16}"
  footer-link:
    backgroundColor: "transparent"
    textColor: "{colors.on-primary-muted}"
    typography: "{typography.body-sm}"
    padding: "{spacing.space-2}"
    height: "{spacing.touch-target}"
  footer-link-hover:
    textColor: "{colors.on-primary}"
  # --- Eyebrows, facts ------------------------------------------------------
  eyebrow-light:
    backgroundColor: "transparent"
    textColor: "{colors.secondary}"
    typography: "{typography.eyebrow}"
  eyebrow-dark:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    typography: "{typography.eyebrow}"
  fact-bar:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink}"
    padding: "{spacing.space-6}"
  fact-value:
    textColor: "{colors.primary}"
    typography: "{typography.stat-display}"
  fact-label:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
  # --- Cards -----------------------------------------------------------------
  product-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "{spacing.space-6}"
  product-card-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
  product-card-selected:
    backgroundColor: "{colors.accent-wash}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
  product-card-media:
    backgroundColor: "{colors.surface-stone}"
    rounded: "{rounded.md}"
  product-card-monogram:
    backgroundColor: "{colors.surface-stone}"
    textColor: "{colors.primary}"
    typography: "{typography.display-lg}"
    rounded: "{rounded.md}"
  product-card-title:
    textColor: "{colors.ink}"
    typography: "{typography.headline-md}"
  product-card-meta:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
  division-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "{spacing.space-6}"
  division-card-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
  button-add-rfq:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.sm}"
    padding: "{spacing.space-4}"
    height: "{spacing.touch-target}"
  button-add-rfq-hover:
    backgroundColor: "{colors.accent-wash}"
    textColor: "{colors.primary}"
  button-add-rfq-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.sm}"
    padding: "{spacing.space-4}"
    height: "{spacing.touch-target}"
  button-add-rfq-selected-hover:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.on-primary}"
  # --- Chips and internal annotations ---------------------------------------
  chip-family:
    backgroundColor: "{colors.sage-tint}"
    textColor: "{colors.secondary}"
    typography: "{typography.chip}"
    rounded: "{rounded.full}"
    padding: "{spacing.space-2}"
  chip-catalogue-item:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.chip}"
    rounded: "{rounded.full}"
    padding: "{spacing.space-2}"
  chip-internal:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    typography: "{typography.chip}"
    rounded: "{rounded.xs}"
    padding: "{spacing.space-2}"
  chip-internal-dark:
    backgroundColor: "transparent"
    textColor: "{colors.on-primary-muted}"
    typography: "{typography.chip}"
    rounded: "{rounded.xs}"
    padding: "{spacing.space-2}"
  note-internal:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    typography: "{typography.chip}"
    padding: "{spacing.space-1}"
  note-internal-dark:
    backgroundColor: "transparent"
    textColor: "{colors.on-primary-muted}"
    typography: "{typography.chip}"
    padding: "{spacing.space-1}"
  notice-bar:
    backgroundColor: "{colors.accent-wash}"
    textColor: "{colors.primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "{spacing.space-3}"
  # --- Catalog controls -------------------------------------------------------
  filter-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    padding: "{spacing.space-4}"
  filter-pill:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.full}"
    padding: "{spacing.space-4}"
    height: "{spacing.touch-target}"
  filter-pill-hover:
    backgroundColor: "{colors.surface-stone}"
    textColor: "{colors.ink}"
  filter-pill-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.full}"
    padding: "{spacing.space-4}"
    height: "{spacing.touch-target}"
  filter-count:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    typography: "{typography.chip}"
  filter-count-selected:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    typography: "{typography.chip}"
  rfq-floating-pill:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-ui}"
    rounded: "{rounded.full}"
    padding: "{spacing.space-6}"
    height: 56px
  rfq-floating-pill-hover:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.on-primary}"
  rfq-floating-pill-count:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary}"
    typography: "{typography.chip}"
    rounded: "{rounded.full}"
    height: 28px
    width: 28px
  empty-state:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-md}"
  # --- Inputs and fields ------------------------------------------------------
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.space-4}"
    height: "{spacing.control-height}"
  input-focus:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.ink}"
  input-error:
    backgroundColor: "{colors.error-wash}"
    textColor: "{colors.ink}"
  input-valid:
    backgroundColor: "{colors.success-wash}"
    textColor: "{colors.ink}"
  input-placeholder:
    textColor: "{colors.ink-muted}"
  field-label:
    textColor: "{colors.ink-soft}"
    typography: "{typography.label-field}"
  field-helper:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
  field-error-text:
    textColor: "{colors.error}"
    typography: "{typography.body-sm}"
  checkbox:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    size: "{spacing.space-6}"
  checkbox-checked:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xs}"
    size: "{spacing.space-6}"
  chip-suggestion:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: "{spacing.space-4}"
    height: "{spacing.touch-target}"
  chip-suggestion-hover:
    backgroundColor: "{colors.surface-stone}"
    textColor: "{colors.primary}"
  chip-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: "{spacing.space-4}"
    height: "{spacing.touch-target}"
  # --- Product detail ---------------------------------------------------------
  breadcrumb:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
  breadcrumb-current:
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
  gallery-main:
    backgroundColor: "{colors.surface-stone}"
    rounded: "{rounded.md}"
  gallery-thumb:
    backgroundColor: "{colors.surface-stone}"
    rounded: "{rounded.sm}"
    size: 72px
  gallery-thumb-selected:
    backgroundColor: "{colors.surface-stone}"
    rounded: "{rounded.sm}"
    size: 72px
  sticky-bar:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    padding: "{spacing.space-4}"
    height: 72px
  spec-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    padding: "{spacing.space-4}"
  spec-row-label:
    textColor: "{colors.ink-muted}"
    typography: "{typography.spec-label}"
  spec-row-value:
    textColor: "{colors.ink}"
    typography: "{typography.spec-value}"
  # --- RFQ page -----------------------------------------------------------------
  rfq-summary-card:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.lg}"
    padding: "{spacing.space-8}"
  rfq-summary-row:
    backgroundColor: "transparent"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    padding: "{spacing.space-3}"
  rfq-summary-meta:
    textColor: "{colors.on-primary-muted}"
    typography: "{typography.body-sm}"
  rfq-buyer-note:
    backgroundColor: "transparent"
    textColor: "{colors.on-primary-muted}"
    typography: "{typography.body-sm}"
  rfq-success-banner:
    backgroundColor: "{colors.success-wash}"
    textColor: "{colors.success}"
    typography: "{typography.headline-sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.space-6}"
---

# Mahoor Caspian Editorial — Mahoor Food

## Overview

Mahoor Food is an Iranian food trading and export house. This prototype does one job: move a qualified international buyer — importer, distributor, retail chain, HORECA buyer or private-label brand — from a first impression to a completed **Request a quotation**. It is not a shop. There is no cart, no price, no "buy now", no badge wall. The interface should read like the catalogue of a long-established export house or a produce monograph from an auction house: composed, editorial, quietly confident, and generous with space.

The visual system, **Caspian Editorial**, is built from three moves. First, **Pristine Ivory pages with Deep Caspian Navy moments**: the page canvas is ivory, while the hero, the RFQ band, the footer and the live-summary card are navy — navy carries authority, ivory carries calm. Second, **a publication typographic voice**: a high-contrast display serif (Cormorant Garamond, with Amiri for Arabic) for every headline and product name, a refined grotesque (Plus Jakarta Sans, with IBM Plex Sans Arabic) for navigation, body and forms, and JetBrains Mono exclusively for eyebrows, chips and specification data. Third, **gold only for the quote path**: Persian Saffron Gold is spent on the header "Request a Quote" button, the single primary call to action in the page body, and thin rules and eyebrows over navy; Pistachio Sage appears only as a botanical secondary accent. The luxury signal is restraint, never decoration.

The **first viewport** of `/` is the signature: a full-viewport real food photograph (caviar close-up or seafood on ice) under a deep-navy scrim with a faint warm grain; the header sits transparent over it; a mono eyebrow reads `IRAN · FOOD TRADING & EXPORT`; the serif H1 reads "The harvest of Iran, presented for the world's tables."; one supporting paragraph; then a gold "Request a quotation" button and an outline-light "Explore the catalogue" button. Everything is aligned to the inline-start edge and weighted to the lower part of the frame — never centred over the image. Nothing else competes above the fold.

**Honesty is part of the aesthetic.** Values the client has not confirmed are never disguised as facts: they appear as a discreet editorial annotation chip (`NEEDS CLIENT CONFIRMATION`, dashed hairline, monospace), and proposed services end with a small monospace note. No certificates, badges, seals, awards, testimonials, client logos, flags, maps or founding years are ever drawn — the system deliberately provides no visual slot for them.

**Motion** is restrained: colour and transform changes of 150–240ms on hover, a single 600ms fade-and-rise on scroll entry, nothing that loops or bounces. The same system serves English (LTR, root routes) and Arabic (`/ar/`, `dir="rtl"`) by mirroring layout through logical properties and swapping the display and UI typefaces through the font fallback chains.

## Colors

The palette is anchored on the five client-specified brand colours plus Muted Architectural Slate, then extended with a small set of derived tokens for surfaces, hairlines and states.

### Palette

- **Primary — Deep Caspian Navy (`primary` #0B192C):** authority and dark surfaces. The hero base and scrim, the RFQ band, the footer, the sticky mobile bar, the mobile menu drawer, the live RFQ summary card, the "Catalogue item" chip, selected filter pills, and headings/wordmark on ivory. Ivory text on navy measures 16.8:1.
- **Ink — Caviar Charcoal (`ink` #1E2022):** all body text and product titles on ivory and card surfaces (15.5:1). `ink-soft` (#43484D) is secondary body text and field labels (8.8:1); `ink-muted` (#5E6570) is metadata, helper text, breadcrumbs and spec labels (5.6:1).
- **Accent — Persian Saffron Gold (`accent` #D4AF37):** the primary CTA fill, 1–2px rules, eyebrows on navy, the focus ring on dark surfaces, and small selection details. Gold is **never** text on ivory (2.0:1) and never a large background field. A gold button always carries navy label text: navy on gold measures 8.4:1, above the 7.8:1 accessibility target. Hover `accent-hover` (#C39B2B) keeps 6.8:1 and pressed `accent-pressed` (#B08A22) keeps 5.5:1 with navy.
- **Secondary — Pistachio Sage (`secondary` #4A6B53):** the botanical accent. Eyebrows on ivory surfaces (5.7:1), the family-label chip text on `sage-tint` (#E7EEE6, 5.0:1), and quiet botanical touches such as the small rule beside a section intro. Sage is never used for actions or errors.
- **Neutral — Pristine Ivory (`neutral` #FAF9F6):** the page canvas. Cards use the warmer porcelain `surface` (#FFFDF9); `surface-stone` (#F1EDE4) is the backdrop behind product photography and the fill of catalogue-only monogram tiles; `hairline` (#E2E8F0) is the 1px decorative divider.
- **Interactive boundary — `border-interactive` (#7E8A97):** 3.3:1 on ivory and on `surface`. Used for input, checkbox and outline-button boundaries where the edge itself identifies a control.
- **On dark — `on-primary` (#FAF9F6), `on-primary-muted` (#B9C2CE, 9.8:1 on navy):** primary and secondary text on navy. `primary-soft` (#13263F) is the raised/hover navy surface; `primary-line` (#243A57) is the hairline divider on navy.
- **Washes — `accent-wash` (#F7EFD8):** the selected product card, the RFQ notice bar and the add-to-RFQ hover. Navy on it measures 15.4:1.
- **Semantic — `error` (#B3261E, 6.2:1 on ivory) with `error-wash` (#FBEAE7); `success` (#2F6B45, 6.0:1) with `success-wash` (#E8F1EA).** Reserved strictly for real form validation and the RFQ prototype-success state. The internal placeholder chip never uses them.

### Contrast rules

Normal text must reach at least 4.5:1 against its actual background — on ivory use `ink`, `ink-soft`, `ink-muted` or `secondary` only; on navy use `on-primary`, `on-primary-muted` or `accent`. Gold text is legal only on navy or `primary-soft`; navy-on-gold is the only legal gold-fill text pairing. Large display text (≥ 32px) may use the same tokens. Non-text control boundaries use `border-interactive`.

### Scrims, grain and gradients

The only gradients in the system are darkening scrims over photography. The hero uses one warm navy scrim, left-to-right in LTR: `linear-gradient(90deg, rgba(11,25,44,0.94) 0%, rgba(11,25,44,0.82) 36%, rgba(11,25,44,0.42) 68%, rgba(11,25,44,0.14) 100%)`, mirrored to `270deg` in RTL, plus a top fade `linear-gradient(180deg, rgba(11,25,44,0.55) 0%, transparent 22%)` behind the transparent header. A static grain overlay (SVG turbulence noise at 4–6% opacity, `pointer-events: none`) sits above the scrim. The text block must always rest where the scrim is at least 0.78 over the lightest area of the photo so ivory text keeps ≥ 4.5:1. No purple, indigo or violet hues, and no multi-colour decorative gradients anywhere.

Balance of area: roughly 70% ivory and porcelain, 20% navy, 8% ink and stone, 2% gold and sage. A viewport should show at most three gold moments — the header quote button, the page's single body CTA, and one rule or eyebrow.

## Typography

Three Latin families are used, each with a non-overlapping role, so they never compete inside one element: **Cormorant Garamond** is the editorial voice (H1, section headings, product and division names, fact numerals, wordmark); **Plus Jakarta Sans** (with Inter fallback) is the functional voice (navigation, buttons, body copy, form labels, inputs, chips with editable text); **JetBrains Mono** is the annotation voice (eyebrows, metadata chips, internal notes, specification tables). The Arabic faces ride inside the same font stacks: Amiri follows Cormorant Garamond, and IBM Plex Sans Arabic follows Plus Jakarta Sans and JetBrains Mono, so `lang="ar"` text resolves automatically.

### Scale

- **`display-xl`** — Cormorant Garamond 88px / 500 / 1.0 / −0.02em. Homepage hero H1 only.
- **`display-lg`** — 64px / 500 / 1.05 / −0.02em. Product detail title, division landing header, RFQ band headline, Arabic hero.
- **`headline-lg`** — 44px / 600 / 1.1 / −0.015em. Section H2s on every page.
- **`headline-md`** — 28px / 600 / 1.15 / −0.01em. Product card names, division card names, service column titles, drawer links.
- **`headline-sm`** — 22px / 600 / 1.25 / 0em. Summary card headings, form group headings, success banner.
- **`stat-display`** — 40px / 500 / 1.0 / −0.01em. Numerals in the fact bar.
- **`wordmark`** — 24px / 600 / 1.1 / +0.08em, set in capitals as `MAHOOR FOOD`.
- **`body-lg`** — Plus Jakarta Sans 19px / 400 / 1.6 / 0em. Hero supporting paragraph, section intros (max 54ch).
- **`body-md`** — 16px / 400 / 1.6 / 0em. Default body, overview text, input text, empty-state text (max 65ch).
- **`body-sm`** — 14px / 400 / 1.55 / +0.01em. Card descriptions, metadata, helper and error text, footer links.
- **`label-ui`** — 15px / 500 / 1.2 / +0.02em. Buttons, navigation, filter pills, summary rows.
- **`label-field`** — 13px / 600 / 1.4 / +0.02em. Form field labels.
- **`eyebrow`** — JetBrains Mono 12px / 500 / 1.2 / +0.1em, capitals. Section eyebrows such as `IRAN · FOOD TRADING & EXPORT`.
- **`chip`** — JetBrains Mono 11px / 500 / 1.3 / +0.08em, capitals. Family labels, "Catalogue item", `NEEDS CLIENT CONFIRMATION`, internal notes, counts, tagline under the wordmark.
- **`spec-label`** — JetBrains Mono 12px / 500 / 1.4 / +0.08em, capitals. Spec table row labels.
- **`spec-value`** — JetBrains Mono 13px / 500 / 1.5 / +0.04em, tabular numerals. Spec table values.

### Responsive step-down

Tokens record the desktop reference size. Scale down per breakpoint; weights and tracking values stay as defined.

| Token | Desktop ≥ 1024 | Tablet 640–1023 | Phone ≤ 639 |
|---|---|---|---|
| display-xl | 88px | 68px | 44px |
| display-lg | 64px | 50px | 36px |
| headline-lg | 44px | 36px | 30px |
| headline-md | 28px | 24px | 22px |
| headline-sm | 22px | 22px | 20px |
| stat-display | 40px | 36px | 32px |
| body-lg | 19px | 18px | 17px |
| body-md | 16px | 16px | 16px |

### Rules

- **Tracking is mandatory on capitals.** Every uppercase mono run uses its token tracking (0.08–0.1em); never set capitals at 0 tracking. All serif headings at 28px and above carry the negative tracking in their tokens. UI labels use +0.02em. Body copy uses 0em.
- **Case:** headings and button labels are sentence case ("Request a quotation", "The harvest of Iran, presented for the world's tables."). Only mono eyebrows, chips, spec labels, the wordmark and the header tagline appear in capitals. Primary navigation may keep its title-case labels (Export Services, Quality & Certificates).
- **Weights:** three weights only — 400 Read, 500 Emphasize, 600 Announce (Cormorant's 500/600 for display, JetBrains Mono 500 for labels). Never use 700+ in Latin faces and never let the browser synthesise bold.
- **Reading:** body copy is always aligned to the inline-start edge (never justified), capped at 65ch. Serif product and division names wrap to two lines maximum.
- **Mono numerals** use tabular figures (`fontFeature` on `spec-value`) for counts, volumes and table data. Product codes, e-mails, phone numbers and other LTR data inside Arabic text are wrapped in `<bdi>` or `dir="ltr"`.

### Arabic and RTL runs

On `/ar/` set `<html lang="ar" dir="rtl">`. Arabic display falls through to **Amiri** (it ships 400 and 700; headings resolve to those — do not synthesise intermediate weights). Arabic UI, body, labels and chips fall through to **IBM Plex Sans Arabic** (400–700 available). Always force `letter-spacing: 0em` on `:lang(ar)` for every token — connected Arabic script must never receive tracking, including mono chips and eyebrows. Arabic body text is set at 16–18px with line-height 1.7 (range 1.6–1.75). `text-transform: uppercase` has no effect on Arabic and must not be relied on for hierarchy there; use size, weight and a gold rule instead. Never italicise Arabic. The Latin wordmark stays in Latin.

## Layout

### Grid and containers

A 12-column grid with a 24px gap underlies every page. Reading pages use the 1280px `container` centred with `gutter-desktop` 40px (tablet 24px, phone 16px) of inline padding; the catalog grid on wide screens and the specification-heavy product view may widen to `container-wide` 1440px. Columns are logical, so the grid mirrors automatically under `dir="rtl"`.

### Vertical rhythm

Sections are separated by `section-desktop` 128px block padding (tablet 80px, phone 56px). Within an editorial section: eyebrow → 16px → heading → 24px → intro or content. Hairline rules (`colors.hairline`) may close a section instead of extra space, but decorative card walls are avoided. The five homepage divisions, featured products, export services, private label, quality register and company story each occupy their own band in ivory; the hero, RFQ band, footer and RFQ summary card are navy.

### Breakpoints

- **Phone ≤ 639px**, **Tablet 640–1023px**, **Desktop ≥ 1024px**, **Wide ≥ 1280px**.
- Catalog and division grids: 4 columns ≥ 1280px, 3 columns 1024–1279px, 2 columns 640–1023px, 1 column ≤ 639px. Featured products: 4 / 2 / 1. Division cards on the homepage: an asymmetric desktop arrangement of two cards (6 columns each) followed by three cards (4 columns each); tablet 2 columns; phone 1 column. Export services: 3 equal columns on desktop separated by 1px `hairline` rules, stacking to 1 column with top hairlines on smaller screens. Related products: 3 columns → 1 on phone.

### Page layouts

- **Header (`/` and all pages):** 84px tall, sticky. Transparent (`site-header-transparent`) over the hero with ivory text; after about 24px of scroll it becomes solid `primary` with a 1px `primary-line` bottom hairline (240ms). Inside: wordmark + small tagline `FOOD TRADING & EXPORT · IRAN` at the inline-start; primary nav next to it (Home · Catalog ▾ · Export Services · Quality & Certificates · About); language pill and the gold "Request a Quote" button at the inline-end. On ≤ 1023px the nav collapses into the drawer trigger and the gold button moves into the drawer.
- **Hero (`/`):** minimum height 100vh (use 100svh where supported); full-bleed photo right-anchored, content column max 860px at the inline-start, vertically weighted to the lower third, block padding above = header height + 64px. Eyebrow (gold on navy), H1 (`display-xl`), supporting paragraph (`body-lg`, max 54ch), then the two CTAs with a 16px gap. No fact numerals, certificates or badges in the hero.
- **Fact bar:** a thin ivory band with top and bottom hairlines; four equal cells (2×2 on phone): serif numeral in `fact-value` above a `fact-label`. Facts stay verbatim: 5 divisions · 43 products with photography · 9 product families · Based in Shahrekord, Iran.
- **Catalog (`/catalog/`):** sticky `filter-bar` directly under the header (offset by the header height), surface background, bottom hairline, raised shadow once stuck. Pills and search share one row on desktop; on phone the pill row scrolls horizontally with 16px inline padding rather than wrapping. Result count sits below the bar in mono `chip` and updates politely (`aria-live="polite"`). Grid follows the breakpoints above; the floating RFQ pill docks at the inline-centre bottom edge.
- **Division landing (`/catalog/fisheries-caviar/`):** an editorial division header — a 16:10 stone-backed photograph at the inline-start or a split with the serif title and a short intro at the inline-end — followed by the 10-item grid using the same cards.
- **Product detail (`/product/beluga-caviar-red-caviar/`):** the notice bar, then a 7/5 split: gallery (main image 4:5 on stone + four 72px thumbnails) at the inline-start, buy-box (family chip, serif title, one-line overview, primary actions) at the inline-end and sticky at the top. Overview, Specifications, Packaging, Origin, Certificates and Related products follow full-width with content capped at 65ch or the 1440px container for the specification tables. The sticky mobile RFQ bar appears on ≤ 1023px only.
- **RFQ (`/rfq/`):** 7/5 split, form at the inline-start directly on ivory, live summary card (`rfq-summary-card`) at the inline-end, sticky with a 24px offset below the header. Below 1024px the columns stack: form first, then the summary card (not sticky). Field groups are separated by 40px; label → input gap 8px; helper/error text 6px below the field. Two fields share a row at ≥ 640px where they are naturally paired (Contact name / Business e-mail; Volume / unit; Incoterms / Destination port).
- **Arabic mirror (`/ar/`):** the full homepage section order and composition mirrored: header elements swap ends, hero text sits at the inline-start (visually right), scrim runs `270deg`, arrows and chevrons point toward the inline-end. Legal and contact lines stay LTR inside `<bdi>`.
- **Footer:** navy band, `site-footer` 64px padding. Four link columns with `eyebrow-dark` headings (Divisions, Company, Contact, Legal), `footer-link` items at 44px height. Legal placeholders read "Privacy — to be provided" and "Terms — to be provided". A bottom bar above a `primary-line` hairline, preceded by a 48px gold rule, carries "Prototype — unpublished draft for owner review" and the language pill.

### RTL and logical spacing

Author every spacing, border and anchor with logical properties: `margin-inline-start/end`, `padding-inline-start/end`, `border-inline-start`, `inset-inline-start/end`, `text-align: start`. Never hard-code left/right padding or floats. Directional glyphs (chevrons, arrows in text links and buttons, breadcrumb separators) are mirrored with `transform: scaleX(-1)` or a swapped icon under `[dir="rtl"]`. Gallery keyboard arrows follow the visual order of the images (mapping reverses in RTL). The floating RFQ pill and sticky mobile bar anchor with `inset-inline` centring and `inset-block-end`, including `env(safe-area-inset-bottom)`.

### Touch targets and motion

Every interactive element is at least 44×44 CSS pixels — nav links, pills, chips, icon buttons, thumbnails, gallery arrows, checkboxes via their label — with at least 8px between adjacent targets. Hover and focus colour changes use 150ms; panels and header state 240ms with `cubic-bezier(0.2, 0, 0, 1)`. Scroll entry translates 12px to 0 with opacity 0→1 over 600ms `cubic-bezier(0.16, 1, 0.3, 1)`, staggered 80ms per item; animate only `transform` and `opacity`. Under `prefers-reduced-motion: reduce`, remove movement and stagger and keep instant or opacity-only change.

## Elevation & Depth

The system is **near-flat**. Hierarchy comes from tone (ivory → porcelain surface → navy), a 1px hairline, whitespace and type scale — not from shadow.

- **Level 0 — flat (default):** no shadow. Cards are `surface` on ivory with a 1px `hairline` border. Inputs and outline buttons use the stronger `border-interactive` boundary.
- **Level 1 — raised:** one shadow only, `0 1px 3px rgba(11,25,44,0.06), 0 10px 20px rgba(11,25,44,0.04)`. Reserved for layers that float above the page: the catalog dropdown (`nav-dropdown`), the RFQ floating pill, the sticky mobile RFQ bar, the scrolled solid header, and product cards in their hover state (alongside a −2px translate).
- **Level 2 — overlay:** the mobile menu drawer slides over a scrim of `rgba(11,25,44,0.60)`; the drawer itself remains flat navy and carries no shadow beyond a subtle edge shadow matching Level 1.
- **On navy surfaces** depth is tonal only: `primary-soft` lifts a panel or hovered pill, `primary-line` draws dividers. Never place drop shadows on navy.
- **Photography** gains depth through the navy scrim and grain described in Colors. No glassmorphism, no backdrop blur, no glow. The focus ring is an accessibility signal, not elevation.

## Shapes

- **Radius scale:** `none` 0px, `xs` 2px, `sm` 4px, `md` 8px, `lg` 12px, `full` 9999px.
- **Mapping:** buttons, inputs, selects, textareas, notice bar and thumbnails use `sm` 4px; product, division and monogram cards, the gallery main image and the nav dropdown use `md` 8px; the RFQ summary card and other large panels use `lg` 12px; the internal annotation chip and checkboxes use `xs` 2px. `full` is reserved for true pills: family chip, "Catalogue item" chip, filter pills, language pill, floating RFQ pill, suggestion and selected product chips, count badge and circular icon buttons. Cards never take a pill radius; buttons never take a pill radius.
- **Lines and rules:** dividers are 1px `hairline` on ivory and 1px `primary-line` on navy. The editorial gold rule is 48px × 2px, aligned to the inline-start edge, placed above major headings on navy (RFQ band, quality register, footer) and above product photography on card hover. Gold rules are decorative and thin — never thick bars.
- **Media shapes:** product photography sits in a 4:5 frame, division photography in 16:10, the gallery main image in 4:5; all frames are radius `md` (gallery) or the card's top corners, with `surface-stone` behind any transparent or portrait photography. The hero photograph is full-bleed with square edges.
- **Catalogue-only monogram:** a `surface-stone` tile of the same 4:5 ratio, radius `md`, with the product's initial centred in Cormorant Garamond (`display-lg`, navy) and a thin inline-start gold rule as its only ornament. Never a grey "no image" box, never a stock substitute.
- **Annotation chip geometry:** 2px radius, transparent fill, 1px dashed `border-interactive` (light) or dashed `rgba(185,194,206,0.6)` (dark), monospace capitals, 8px padding. It reads as a pencil note in the margin, not a warning.
- **Icons:** simple 1.5px-stroke SVG glyphs at 20px inside 44px targets — chevron, arrow, check, close, search, menu. No emoji, no filled colour icon sets, and no certificate, seal, flag, globe or map iconography.

## Components

Convention: where a control fixes its `height`, the `padding` token gives its inline padding and the control centres its content vertically; chips and other auto-height pills take the padding on all sides. All controls show `:focus-visible` as a 2px solid ring with 2px offset — `colors.primary` on ivory and surface backgrounds, `colors.accent` on navy; the gold primary button takes a `colors.primary` ring so it remains visible against both gold and ivory. Never remove an outline without this replacement.

### Buttons

- **`button-primary`** — gold fill, navy label, `label-ui`, 48px height, 24px inline padding, 4px radius. Hover `button-primary-hover` darkens to `accent-hover` and lifts −1px; active uses `accent-pressed` with no lift. Used for the quote path only: the header "Request a Quote" button, plus one body CTA per page — "Request a quotation", "Start an RFQ" or "Preview request"; "Add to RFQ" takes gold only on a view where it is the sole body CTA.
- **`button-outline-light`** — transparent with ivory label and a 1px `rgba(250,249,246,0.55)` border on navy or photography; hover `button-outline-light-hover` fills a 10% ivory veil. Used for "Explore the catalogue" in the hero and "Talk to us" in the RFQ band.
- **`button-outline-dark`** — transparent with navy label and 1px `border-interactive` border on ivory; hover `button-outline-dark-hover` inverts to navy fill with ivory label. Used for secondary actions such as the product-detail "Add to RFQ" before selection, "Clear filters" and the catalog empty-state reset.
- **`button-text-link` / `button-text-link-dark`** — no fill, `label-ui`, 44px minimum height, navy label on ivory or `accent` label on navy, with a 1px gold underline offset 4px and a trailing arrow glyph. On hover the underline thickens to 2px and the arrow moves 4px toward the inline-end (dark variant label lightens to `#E6C55A`). Used for "View division →", card "Details", "View full catalogue →" and footer contact links. In RTL the arrow flips and moves toward the left. Button labels are sentence case; a button never contains more than one icon.

### Product cards

- **`product-card`** — surface porcelain, `md` radius, 24px padding (16px on phone), 1px `hairline` border, no shadow at rest. Anatomy top to bottom: 4:5 media frame (`product-card-media`) with the real client photograph; chip row with `chip-family` and, for catalogue-only items, `chip-catalogue-item`; serif name (`product-card-title`, two lines max); optional verified origin line (`product-card-meta`, omitted when unverified); action row with `button-add-rfq` at the inline-start and the "Details" text link at the inline-end. No price, currency, MOQ or cart control ever appears.
- **Hover (`product-card-hover`, `division-card-hover`)** — Level 1 shadow, −2px translate, a 2px gold rule fades in across the top edge, the photograph scales to 1.03 over 400ms, and the title/arrow take `primary`. Keyboard `:focus-within` shows the same treatment.
- **Selected "In RFQ list" (`product-card-selected`)** — `accent-wash` fill with a 1px `accent` border; the action becomes `button-add-rfq-selected` (navy fill, ivory label with a small gold check glyph, text "In RFQ list"), hover `button-add-rfq-selected-hover`. The control is a toggle with `aria-pressed="true"`. Selection is a calm state, never an alert.
- **Catalogue-only items** — the photograph is replaced by `product-card-monogram`; the "Catalogue item" chip is always visible; no invented imagery or icon is used.
- **Division cards (`division-card`)** — the same surface, radius and hover language with a 16:10 photograph, serif division name, one-line description in `product-card-meta`, and a "View division →" text link. They share the product-card tokens for fill, border and motion. Related products reuse the product card unchanged.

### Chips and internal annotations

- **`chip-family`** — sage-tint pill, sage capitals in `chip` (11px mono), 8px padding; names the product family (e.g. CAVIAR & STURGEON).
- **`chip-catalogue-item`** — solid navy pill with ivory capitals, same geometry; marks items that exist only in the catalogue.
- **`chip-internal`** — the `NEEDS CLIENT CONFIRMATION` annotation: transparent, 2px radius, 1px dashed `border-interactive`, `ink-muted` mono capitals, 8px padding. Used for every unverified specification, packaging and certificate value, and inline inside the quality register block and the product notice bar. **`chip-internal-dark`** is its navy-surface twin using `on-primary-muted` text.
- **`note-internal` / `note-internal-dark`** — the unboxed variant: mono capitals in `ink-muted` (or `on-primary-muted`), no border, optionally preceded by a 16px hairline. Used for "Proposed service — terms to be confirmed" under each export-services column and for legal "to be provided" notes.
- **`notice-bar`** — `accent-wash` band, 4px radius, 12px padding, navy `body-sm` text, for the product-detail line "Prototype draft · unverified values are marked NEEDS CLIENT CONFIRMATION".

### Inputs and fields

- **`input`** — surface fill, `ink` text in `body-md`, 4px radius, 48px height, 16px inline padding, 1px `border-interactive` border. Textarea shares the look with a 128px minimum height. Selects share the box with a trailing chevron that mirrors in RTL. Search reuses the input with a leading 20px search glyph and a trailing 44px clear button (`icon-button-dark`).
- **Focus (`input-focus`)** — white fill, 1px `colors.primary` border and the 2px primary ring at 2px offset, shown on `:focus`.
- **Error (`input-error`)** — `error-wash` fill with a 1px `error` border; the message below uses `field-error-text` with a small error glyph, is linked by `aria-describedby`, and carries `aria-invalid="true"`. Errors appear on the first blur after editing (`:user-invalid`, never `:invalid`) and clear on input while the user is recovering; on submit, focus moves to an error summary heading above the form (`tabindex="-1"`, no `role="alert"`; inline errors keep `role="alert"`).
- **Valid (`input-valid`)** — `success-wash` fill with a 1px `success` border and a trailing check glyph, shown only after the field has been touched and is valid — never on a pristine field.
- **Labels and helpers** — `field-label` above the field (required fields marked with an `ink-muted` asterisk that is `aria-hidden`); `field-helper` for guidance such as "No minimum order is promised here"; placeholder text uses `input-placeholder`.
- **Checkboxes** — 24px box, 2px radius, 1px `border-interactive`; checked state `checkbox-checked` (navy fill, ivory check glyph). The whole label row is a 44px target. Company type and Incoterms choices use pill-style choice chips reusing `filter-pill` / `filter-pill-selected`.

### Navigation

- **Header** — `site-header` / `site-header-transparent`, 84px height, 24px inline padding; `wordmark` + `tagline` at the inline-start; `nav-link` items at 44px height, hover and open state `nav-link-hover` (gold label); the current page is marked by a 2px gold underline offset 10px.
- **Dropdown** — `nav-dropdown` surface panel, 8px radius, 8px padding, 1px `hairline` border, Level 1 shadow, minimum width 360px, opening 8px below the trigger aligned to the inline-start. Five `nav-dropdown-item` rows (44px height) each show the division name in `label-ui` and its count in `nav-dropdown-meta` at the inline-end; hover `nav-dropdown-item-hover` adds a 2px gold bar at the inline-start edge. A hairline separates a final "View full catalogue →" text link. The trigger chevron rotates 180° when open; `aria-expanded` and `aria-controls` are required, Escape closes and returns focus.
- **Language pill** — `language-pill` capsule with two 44px segments, EN and AR, mono `chip` capitals; the active language uses `language-pill-active` (gold fill, navy text). Text only — no flags. Each segment carries its own `lang` and `hreflang`.
- **Mobile drawer** — `mobile-menu-drawer`: navy, full height, width `min(100%, 420px)`, anchored to the inline-end, 24px padding, slides in over the scrim for 320ms; the trigger and close controls are `icon-button` 44px. Links use `drawer-link` (serif `headline-md`, ivory, 64px height, `primary-line` hairlines), hover `drawer-link-hover` gold. "Catalog" expands to the five divisions as indented `drawer-link` items at `body-md`. The drawer closes with the language pill (two 44px segments) and a full-width `button-primary`. Focus is trapped, body scroll is locked, Escape closes and focus returns to the trigger. On ≤ 1023px the bar shows the wordmark, a compact language toggle and the menu trigger; the gold button lives in the drawer.
- **Footer** — `site-footer` navy band as described in Layout; `footer-link` items in `on-primary-muted` at 44px height, hover `footer-link-hover` ivory with a 1px gold underline; headers `eyebrow-dark`; the bottom legal line in `note-internal-dark`.

### Catalog controls

- **Filter pills** — `filter-pill`: transparent capsule with 1px `hairline` border, navy text, 44px height, 16px inline padding; hover `filter-pill-hover` uses `surface-stone`. Selected `filter-pill-selected` is solid navy with ivory label and the count in `filter-count-selected` gold; unselected counts use `filter-count`. The row is "All 63" followed by the five divisions with counts 10, 10, 8, 20, 15. It is a single-select group of toggle buttons or links with `aria-pressed` / `aria-current`.
- **"Catalogue only" legend** — a small `chip-catalogue-item` sample followed by `body-sm` text ("Catalogue item — photographed range pending") explains the indicator shown on cards.
- **Result count and empty state** — the count reads e.g. "Showing 10 of 63 items" in `chip` mono, `ink-muted`. The empty state (`empty-state`) is an unboxed centred block: serif `headline-sm` "No products match these filters.", one line of guidance, and a `button-outline-dark` "Clear filters". Never a sad-face illustration.
- **Floating RFQ pill (`rfq-floating-pill`)** — fixed at the block-end centre, 56px tall, navy capsule, ivory `label-ui` text "RFQ list · n items → Review", 24px inline padding, Level 1 shadow, hover `rfq-floating-pill-hover`. The count sits in `rfq-floating-pill-count` (28×28 gold disc, navy mono numeral). It appears with a 240ms rise-and-fade only when the list is non-empty, uses the gold focus ring, and is hidden on `/rfq/` and on product pages that show the sticky bar.

### Product detail

- **Breadcrumb** — `breadcrumb` links (ink-muted, 44px targets via padding) separated by mirrored chevrons, the current page in `breadcrumb-current`.
- **Gallery** — `gallery-main` stone frame, 4:5, 8px radius; four `gallery-thumb` buttons at 72px (4px radius, 1px hairline, 72% opacity until hovered or selected). The selected thumbnail (`gallery-thumb-selected`) is fully opaque with a 2px navy ring offset 2px. Previous/next are `icon-button-dark` arrows floating at the inline edges; left/right arrow keys move through images in visual order (reversed in RTL); thumbnails are buttons with descriptive labels and `aria-current`; the counter "1 / 4" sits in a mono chip.
- **Primary actions** — "Add to RFQ" uses `button-outline-dark` and turns to `button-add-rfq-selected` ("In RFQ list" with gold check) when active; "Request a quotation" is `button-primary`, gold. They sit side by side, wrapping on phone, with a 12px gap.
- **Specification tables** — `spec-row` definition rows (16px block padding, bottom 1px `hairline`) with the label at the inline-start in `spec-row-label` (mono capitals, ~30% width) and the value in `spec-row-value`; unverified values render as `chip-internal`. Rows: Grade, Size, Origin, Processing, Shelf life, Storage; Packaging rows: Net weight, Carton, Private label. Below 640px each row stacks label above value. The Certificates section is a single quiet paragraph with one `chip-internal` and no icons or logos.
- **Sticky mobile bar (`sticky-bar`)** — fixed to the bottom edge below 1024px, 72px tall plus safe-area inset, navy, 16px padding, top hairline `primary-line`, Level 1 shadow. The product short name in serif `headline-sm`, ivory, truncates at the inline-start; at the inline-end a compact 44px-tall `button-primary` "Add to RFQ" (toggling to a transparent, gold-outlined "In RFQ list" state on navy). It never appears together with the floating RFQ pill.

### RFQ page

- **Live summary card (`rfq-summary-card`)** — navy panel, 12px radius, 32px padding, `on-primary` text. Top: `eyebrow-dark` in mono gold ("LIVE SUMMARY") and a serif `headline-sm` "Your request". Rows (`rfq-summary-row`, top `primary-line` hairline) list selected products, volume and unit, Incoterms, destination port, company type and private-label interest, with labels in `rfq-summary-meta`; an empty row uses `rfq-summary-meta` ("No products added yet — add items from the catalogue or choose below"). Bottom: a 48px gold rule, then the three buyer notes in `rfq-buyer-note`, each led by a 6px gold square: "One request, many products.", "No prices are shown — quotations are prepared per request.", "Incoterms and volumes are indicative; final terms are confirmed in the quotation."
- **Product multi-select** — available products appear as `chip-suggestion` pills (surface, 1px hairline, 44px height, leading plus glyph; hover `chip-suggestion-hover`); chosen ones become `chip-selected` navy pills with ivory text and a trailing close glyph in its own 44px hit area. At least one product can also be added via a search field reusing `input`. Volume is free text plus a unit select (MT / kg / cartons) with `input-placeholder` examples and no minimum-order claim.
- **Submit and success** — "Preview request" is `button-primary`. On a valid submit the form is replaced by `rfq-success-banner` (success-wash, `success` text, serif heading "Prototype: this request was not sent") followed by a read-only summary card repeating the entered values with the same `rfq-summary-card` styling; focus moves to the banner. No network request, e-mail or storage occurs. The consent row reads "Prototype only — data is not sent".

## Do's and Don'ts

- **Do** keep normal text at least 4.5:1 against its real background — `ink`, `ink-soft`, `ink-muted` or `secondary` on ivory/surface; `on-primary`, `on-primary-muted` or `accent` on navy; and only navy-on-gold for the primary button. Never set gold text on ivory, and use sage text only on ivory, surface or sage-tint.
- **Do** make every interactive target at least 44×44 CSS pixels and show a visible focus ring on `:focus-visible` (2px, 2px offset, navy on light, gold on dark). Never write `outline: none` without that replacement.
- **Do** spend gold only on the quote path — the header "Request a Quote" button and one `button-primary` in the page body — plus thin rules and eyebrows. Let ivory, navy and typography carry the luxury.
- **Do** render every unverified value as the `chip-internal` annotation (dashed hairline, mono capitals, muted ink) and every proposed service or missing legal text as `note-internal`. These are deliberate editorial annotations, never errors and never facts.
- **Do** keep the hero H1 aligned to the inline-start over its scrimmed photograph, and keep one H1 and one body-level gold CTA per page.
- **Do** mirror everything for `/ar/`: `dir="rtl" lang="ar"`, logical properties, flipped chevrons and arrows, a `270deg` hero scrim, and `letter-spacing: 0em` on every Arabic run. Wrap e-mails, phone numbers and codes in `<bdi>`.
- **Do** use real client product photographs; use the stone monogram tile and "Catalogue item" chip only where no photograph exists. Give every image descriptive `alt` text.
- **Do** respect `prefers-reduced-motion`, animate only transform and opacity, and keep hover transitions at 150ms.
- **Don't** show certificates, badges, seals, awards, testimonials, client logos, flags, maps, founding years, capacities, destination countries or invented metrics — not even as decorative illustrations. The system has no slots for them.
- **Don't** write banned claims or phrases: "24-hour response", "certified origin", "ISO certified", "CITES certified", "exported to 30 countries", "world-class", "rivaling Norwegian salmon". No response-time promises in the "Talk to us" link.
- **Don't** add a cart, prices, currency, "Buy now", MOQ, grades, weights, shelf life or storage values. Quotations are prepared per request.
- **Don't** use purple, indigo or violet, multi-colour gradients, two-stop purple-to-blue hero gradients, or any gradient other than a darkening navy scrim.
- **Don't** use emoji as icons, filled colour icon sets, seal or globe iconography; use the 1.5px-stroke glyphs only.
- **Don't** use pure black (`#000000`) for text or pure white as the page canvas; don't put shadows, glows or glassmorphism on navy; don't exceed the single Level 1 shadow.
- **Don't** build interchangeable card grids or SaaS-style panels; no card with a coloured left-border accent, and no pill radius on cards or buttons.
- **Don't** apply letter-spacing, uppercase or italics to Arabic text, synthesise Amiri weights, or justify body copy.
- **Don't** show the floating RFQ pill on `/rfq/` or alongside the product sticky mobile bar, and don't centre the hero headline over the image.
