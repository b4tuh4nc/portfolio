```markdown
# Design System Document

## 1. Overview & Creative North Star: "The Kinetic Monolith"

This design system is engineered to move beyond the static portfolio. The Creative North Star, **The Kinetic Monolith**, envisions the interface as a high-precision instrument—heavy, stable, and grounded in deep charcoal, yet brought to life by high-frequency energy "pulses" (Electric Blue and Matrix Green). 

We reject the "boxed-in" template look. Instead, we embrace **Intentional Asymmetry**. Large-scale `display-lg` typography should bleed off the grid or overlap surface containers, creating a sense of raw technical power. We use depth not through shadows, but through **Tonal Stratification**, making the portfolio feel like a seamless piece of hardware rather than a collection of web elements.

---

## 2. Colors: Tonal Depth & The High-Frequency Accent

The palette is rooted in a deep-space `surface` (#131313). We differentiate technical "modules" through color shifts rather than structural lines.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning or layout containment. 
*   **How to separate:** Use a `surface-container-low` section sitting directly against a `surface` background. The shift in hex value is the boundary.
*   **Exception:** Functional "Ghost Borders" are permitted only for input fields or interactive cards using `outline-variant` at 15% opacity.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. 
*   **Base:** `surface-container-lowest` (#0E0E0E) for background-level "wells."
*   **Mid:** `surface` (#131313) for the primary content canvas.
*   **Elevated:** `surface-container-high` (#2A2A2A) for floating technical panels.
*   **Nesting:** Place a `secondary_container` (Matrix Green) element inside a `surface_container_highest` block to create a "Glow-in-the-Dark" technical readout effect.

### Glass & Gradient Signature
To avoid a flat, "cheap" dark mode, use **Glassmorphism** for navigation bars and floating action menus. Use `surface` at 70% opacity with a `20px` backdrop-blur. 
*   **Signature Texture:** Main CTAs should use a linear gradient: `primary` (#ADC6FF) to `primary_container` (#4B8EFF) at a 135-degree angle to simulate the sheen of brushed titanium.

---

## 3. Typography: Editorial Technicality

We pair the precision of **Space Grotesk** (Display/Headlines) with the hyper-readability of **Inter** (Body) and the "Dev-Centric" soul of **Monospace**.

*   **Display Scale (`display-lg` to `display-sm`):** Set in Space Grotesk. Use tight letter-spacing (-0.04em). These are your "Brand Statements." Don't be afraid to let a `display-lg` headline sit asymmetrically at the top-left, overlapping a `surface-container` edge.
*   **The Technical Subtext:** Use `label-md` or `label-sm` in a Monospace font for metadata (e.g., timestamps, git hashes, or tech stacks). This reinforces the "Computer Engineer" identity.
*   **Body Copy:** Inter is used for `body-lg` to `body-sm`. Maintain a generous line-height (1.6) to ensure the high-contrast text doesn't cause eye strain against the charcoal background.

---

## 4. Elevation & Depth: Tonal Layering

Traditional drop shadows are too "organic" for this system. We use light and tone to define space.

*   **The Layering Principle:** Depth is achieved by stacking. A `surface-container-lowest` card placed on a `surface` background creates an "etched" look. A `surface-container-high` card on a `surface` background creates a "raised" look.
*   **Ambient Shadows:** If a floating element requires a shadow, it must be `primary` tinted. Use a blur of `40px` with an opacity of `6%`. This mimics the "glow" of a screen in a dark room.
*   **The "Ghost Border" Fallback:** If accessibility requires a stroke, use `outline` at 20% opacity. It should feel like a suggestion of a border, not a fence.
*   **Interaction Glow:** On hover, interactive elements should transition from a "Ghost Border" to a subtle outer glow using the `secondary` (Matrix Green) or `primary` (Electric Blue) color at 30% opacity.

---

## 5. Components: The Engineering Kit

### Buttons
*   **Primary:** Gradient of `primary` to `primary_container`. No border. `xl` roundedness (0.75rem).
*   **Secondary (Technical):** `surface-container-highest` background with a `secondary` (Matrix Green) `label-md` monospace text.
*   **Tertiary:** No background. Underline using `primary` at 40% thickness, appearing only on hover.

### Cards & Lists
*   **Forbid Divider Lines.** Separate list items using `8px` of vertical whitespace. 
*   **Hover State:** When hovering over a card, shift the background from `surface-container` to `surface-bright`.

### Inputs & Code Snippets
*   **Input Fields:** Use `surface-container-lowest`. On focus, the bottom border "activates" with a `2px` `primary` (Electric Blue) line.
*   **Code Blocks:** Always use `surface-container-lowest`. Use Matrix Green (`secondary`) for syntax highlighting of strings and Electric Blue (`primary`) for functions.

### Additional Component: "The Status Pulse"
A small `8px` circle using `secondary_container` with a `ping` animation. Use this next to "Available for Work" or "System Status" labels to lean into the computer engineering aesthetic.

---

## 6. Do’s and Don’ts

### Do:
*   **Use Mono for Data:** Use monospace fonts for anything that looks like "data" (dates, version numbers, coordinates).
*   **Embrace Negative Space:** Allow `24` (6rem) or even `32` units of spacing between major sections to let the "Monolith" breathe.
*   **Asymmetric Layouts:** Place text on the left and imagery/code on the far right, breaking the 12-column symmetry.

### Don’t:
*   **Don't use pure White (#FFFFFF):** Always use `on_surface` (#E5E2E1) for text to prevent "halidom" (visual vibrating) on dark backgrounds.
*   **Don't use 100% Opacity Borders:** They feel "bootstrap" and "generic." Keep borders ghosted or non-existent.
*   **Don't use standard Shadows:** Avoid black `rgba(0,0,0,0.5)` shadows. They muddy the deep charcoal surfaces. Use tonal shifts instead.

---

**Director's Final Note:** This system should feel like a high-end terminal—expensive, precise, and unmistakably technical. Every pixel must feel like it was placed there with mathematical intent.