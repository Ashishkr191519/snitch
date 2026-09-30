---
name: Modern Fashion Editorial Auth
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#45464c'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#575e70'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#141b2b'
  on-primary-container: '#7d8497'
  inverse-primary: '#c0c6db'
  secondary: '#555f70'
  on-secondary: '#ffffff'
  secondary-container: '#d6e0f4'
  on-secondary-container: '#596374'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#151c25'
  on-tertiary-container: '#7d8490'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dce2f7'
  primary-fixed-dim: '#c0c6db'
  on-primary-fixed: '#141b2b'
  on-primary-fixed-variant: '#404758'
  secondary-fixed: '#d9e3f7'
  secondary-fixed-dim: '#bdc7db'
  on-secondary-fixed: '#121c2a'
  on-secondary-fixed-variant: '#3d4757'
  tertiary-fixed: '#dce3f0'
  tertiary-fixed-dim: '#c0c7d3'
  on-tertiary-fixed: '#151c25'
  on-tertiary-fixed-variant: '#404752'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.03em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-caps:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.06em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style
This design system sets an architectural, hyper-focused aesthetic tailored for high-end digital fashion commerce authentication and customer onboarding. It emphasizes understated luxury through spatial poise, zero decorative excess, deliberate monochrome balance, and immediate usability.

- **Brand Personality**: Confident, refined, effortless, modern luxury.
- **Target Audience**: Style-conscious digital shoppers expecting frictionless, secure, and prestige-level interactions.
- **Emotional Response**: Immediate trust, seamless convenience, and effortless exclusivity.
- **Design Movement**: Elevated Modernism combined with subtle architectural layout principles. High-contrast typography paired with soft-neutral surfaces removes magazine clutter and focuses exclusively on clean interaction pathways.

## Colors
The palette is built strictly on a tonal grayscale to let brand typography, user focus, and fashion photography speak without color interference.

- **Canvas & Surfaces**:
  - `Base Surface`: `#f8f9fa` (Off-white studio backdrop)
  - `Card Surface`: `#ffffff` (Pure crisp white)
  - `Subtle Surface`: `#f3f4f6` (Secondary field fills, hover states, and inactive pills)
- **Borders & Separators**:
  - `Subtle Border`: `#e5e7eb` (Standard structural border for inputs and containers)
  - `Focus / Hover Border`: `#111827` (Pitch black high-contrast outline)
- **Text & Accents**:
  - `Primary Text & Dominant CTA`: `#111827` (Pitch black deep charcoal)
  - `Secondary Text & Body`: `#374151` (Grounded charcoal)
  - `Muted / Placeholder`: `#9ca3af` (Legible mid-tone gray)
- **System States**:
  - `Error / Destructive`: `#dc2626`
  - `Success`: `#16a34a`

## Typography
The system employs a dual-sans hierarchy: **Plus Jakarta Sans** provides a contemporary, clean editorial presence for titles and hero auth prompts, while **Inter** delivers razor-sharp legibility across labels, helpers, and input values.

- Headings use tight negative tracking (`-0.02em` to `-0.03em`) to impart an upscale, editorial posture.
- Form field labels rely on `label-caps` (uppercase) or `label-md` for concise, legible guidance.
- Body copy maintains generous line heights to preserve breathing room inside compact auth forms.

## Layout & Spacing
Authentication experiences are strictly centered around a single-column focal layout, locking focus onto the task while eliminating conversion friction.

- **Authentication Card Constraints**: Auth containers are constrained to a minimum of `480px` and a maximum width of `520px` on desktop and tablet viewports.
- **Canvas Alignment**: Vertically and horizontally centered on viewports `>= 768px`. On viewports `< 768px`, the card spans full-width with edge-to-edge sheet behavior or `1rem` horizontal padding.
- **Vertical Stack Cadence**:
  - `space-xs` (4px): Field-to-helper text or inline tags.
  - `space-sm` (8px): Label-to-input gap.
  - `space-md` (16px): Intra-group spacing between related form elements.
  - `space-lg` (24px): Inter-group spacing (e.g., input cluster to submit CTA).
  - `space-xl` (40px): Section transitions (e.g., header-to-form, form-to-alternative auth providers).

## Elevation & Depth
Elevation is maintained using subtle, diffuse ambient shadows coupled with precise hairline boundaries, avoiding heavy dropped blurs.

- **Base Ambient Shadow**: `0 1px 3px rgba(17, 24, 39, 0.04), 0 10px 24px -4px rgba(17, 24, 39, 0.06)`. This keeps the pure white card floating seamlessly over the `#f8f9fa` backdrop.
- **Dropdowns & Popovers**: `0 4px 6px -1px rgba(17, 24, 39, 0.05), 0 12px 28px -2px rgba(17, 24, 39, 0.08)`.
- **Focus Rings**: Non-blurry, dual-offset rings composed of a `2px` solid `#111827` stroke separated by a `2px` white space container gap (`box-shadow: 0 0 0 2px #fff, 0 0 0 4px #111827`).
- **Surface Layering**: Crisp `1px` borders (`#e5e7eb`) define structure without visual clutter.

## Shapes
Geometry uses a controlled **Soft (Level 1)** curve radius. This provides an architected, tailoring-inspired silhouette rather than a bubbly or playful feel.

- **Inputs, Buttons, and Minor Controls**: `0.375rem` (6px) border radius for crisp precision.
- **Auth Card Panels**: `0.5rem` (8px) to `0.75rem` (12px) border radius, delivering clean structure.
- **Pills / Badges**: `9999px` strictly reserved for verification badges, status tags, and secondary social pills.

## Components

### Buttons
- **Primary Action (Log In / Sign Up)**: Solid `#111827` background, pure white text, 48px height, 14px semi-bold font. Transition on hover to `#1f2937` with subtle translateY(-1px).
- **Secondary / Social Auth (Apple, Google, Passkey)**: Pure white background, 1px `#e5e7eb` border, `#111827` text and icon. Hover shifts to `#f9fafb` with `#d1d5db` border.
- **Ghost / Link Buttons**: Text only (`#374151`), underline on hover, 14px regular font, zero horizontal padding.

### Input Fields
- **Touch-Friendly Dimensions**: Minimum `48px` height with `14px` horizontal padding to allow effortless mobile tap targets.
- **Typography & States**: 15px font size to prevent mobile iOS zoom. Neutral border `#e5e7eb`, background `#ffffff`.
- **Focus State**: Hairline transition to `#111827` border paired with high-definition crisp focus ring.
- **Floating / Fixed Labels**: `label-md` uppercase `#374151` resting 8px above the field.

### OTP & PIN Cells
- Dedicated single-digit inputs: 52px width by 56px height. Centered text, 20px semi-bold. Active cell switches to pitch-black border with instant caret blink.

### Checkboxes & Segment Selectors
- **Checkbox**: 18px square, `0.25rem` radius, 1.5px border `#d1d5db`. Checked state fills `#111827` with a pure white check icon.
- **Auth Mode Switcher (Sign In / Register)**: Segmented pill bar with a light gray background (`#f3f4f6`), inset padding of 4px, containing full-width toggles with active selection highlighted in pure white.

### Auth Cards
- `480px` to `520px` width. Padding: `40px` (desktop), `24px` (mobile). Pure white background, `1px solid #e5e7eb`, elevated via subtle ambient diffuse shadow.