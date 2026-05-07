---
trigger: always_on
---



# 🎨 Detailed UI Rulebook: "Classic Cinematic"

## 1. Color Palette & Theming
Your application uses a strict dark theme. There is no "Light Mode." Pure white (`#FFFFFF`) should be avoided except for high-contrast icons or specific text highlights.

### Base & Surfaces
* **App Background:** `#0a0a0a` (`bg-neutral-950`). Use this on the main `<body>`.
* **Surface Level 1 (Cards, Sections):** `#171717` (`bg-neutral-900`).
* **Surface Level 2 (Hover states, Modals, Dropdowns):** `#262626` (`bg-neutral-800`).
* **Glassmorphism (Navbar/Sticky Headers):** `#171717cc` (`bg-neutral-900/80` combined with `backdrop-blur-md`).

### Accents & Actions
* **Primary Action (Red):** `#b91c1c` (`bg-red-700`). Use for "Book Now", "Pay Now", and the primary selected state of UI elements.
* **Primary Hover (Lighter Red):** `#dc2626` (`bg-red-600`).
* **Secondary Accent (Gold):** `#f59e0b` (`text-amber-500`, `border-amber-500`). Use for movie titles, pricing, focus rings, and VIP tags.
* **Semantic Success:** `#16a34a` (`text-green-600`). Use strictly for the "Payment Successful" animation.

### Typography Colors
* **Primary Text (Headings/Active):** `#f5f5f5` (`text-neutral-100`).
* **Secondary Text (Body copy, Subtitles):** `#d4d4d4` (`text-neutral-300`).
* **Muted Text (Genres, Timestamps, Disabled):** `#737373` (`text-neutral-500`).

---

## 2. Typography Rules
* **Primary Font:** `Inter` (or `Roboto`). It provides a clean, modern contrast to the heavy colors.
* **Headings (H1, H2):** Always use `font-bold` or `font-extrabold`. Add `tracking-tight` (negative letter spacing) for a modern look. Example: `text-4xl font-extrabold tracking-tight text-neutral-100`.
* **Subheadings (H3, H4):** Use `font-semibold` with `text-amber-500`.
* **Body Text:** Use `text-base` or `text-sm` with `font-normal` and `leading-relaxed` (for readable line height).

---

## 3. Component Geometry & Shadows
* **Border Radius:** * Inputs, Buttons, Badges: `rounded-lg` (8px).
    * Movie Cards, Modals, Images: `rounded-xl` (12px).
* **Borders:** Use borders sparingly. When necessary to separate dark elements, use `border border-neutral-800`.
* **Shadows:** Standard shadows don't show up well on black backgrounds. Instead, use "Glows" (colored box-shadows) or inner borders.
    * *Modal Shadow:* `shadow-[0_0_40px_rgba(0,0,0,0.8)]` (Deep black shadow to elevate the modal).
    * *Gold Glow:* `shadow-[0_0_15px_rgba(245,158,11,0.2)]` (For focused elements).

---

## 4. Interactive States & Animations
To make the UI feel premium on camera, every interactive element must respond to the user.

* **Buttons (Primary Red):**
    * Base: `bg-red-700 text-white transition-all duration-300`.
    * Hover: `hover:bg-red-600 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-900/50`.
    * Active (Click): `active:scale-95 active:translate-y-0`.
* **Cards (Movie Posters):**
    * Base: `relative overflow-hidden rounded-xl transition-all duration-500`.
    * Hover: `hover:scale-[1.02] hover:ring-2 hover:ring-amber-500/50 group`.
* **Inputs (Forms):**
    * Base: `bg-neutral-900 border border-neutral-800 text-neutral-100 rounded-lg outline-none transition-all duration-300`.
    * Focus: `focus:border-amber-500 focus:ring-1 focus:ring-amber-500`.
* **Loading States:** Use a pulsing effect (`animate-pulse`) for skeleton loaders before Firebase data resolves, rather than basic spinning wheels.

---

## 5. Specific Component Guidelines

### A. The 3D Seat Map Canvas (Three.js)
* The Canvas container must have `bg-neutral-950` to blend seamlessly into the background.
* **Seat Colors (3D Materials):**
    * Available: `color="#262626"` (Neutral 800).
    * Selected (By User): `color="#b91c1c"` (Red 700).
    * Occupied (By Others): `color="#404040"` (Neutral 700) with lower opacity/disabled interactions.

### B. Showtime Selectors (Time Pills)
* Default: `border border-neutral-700 text-neutral-400 rounded-lg px-4 py-2`.
* Selected: `border-amber-500 bg-amber-500/10 text-amber-500`.

### C. Scrollbars (Global)
You must hide the default ugly browser scrollbar to maintain the cinematic feel.
* Track: `bg-neutral-950`.
* Thumb: `bg-neutral-800 hover:bg-neutral-700` rounded.

***


