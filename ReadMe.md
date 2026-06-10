# Dar Zitoun (دار الزيتون) — Algerian Restaurant Website

🌐 **Live:** [dar-zitoun.vercel.app](https://dar-zitoun-pearl.vercel.app/)

A premium, modern, and elegant single-page website built for **Dar Zitoun** (House of Olive), an authentic Algerian restaurant located at 42 Rue Didouche Mourad, Algiers.

The website is fully mobile-responsive, features a rich visual layout using custom AI-generated culinary assets, smooth scroll reveal animations, an interactive Leaflet map, and a dynamic English/Arabic language switch.

---

## 🎨 Brand Design System

The design is built around a warm Mediterranean and Algerian palette:
- **Terracotta** (`#C85A32`): Echoes traditional clay pots, brick tiles, and Algerian warmth.
- **Gold** (`#D4AF37`): Highlights borders, decorative dividers, interactive elements, and prices.
- **Deep Olive Green** (`#1E3F20`): Establishes the core restaurant vibe ("House of Olive") and frames text and header components.
- **Sand/Alabaster** (`#FAF7F2`): A soft, clean background ensuring contrast and ease of reading.

### Decorative Accents
Subtle Arabic zellij geometric star patterns are embedded directly into the background of various sections via optimized inline SVGs in CSS, ensuring a high-end, cultural atmosphere without affecting page performance.

---

## 📂 Project Structure

```
Restaurant/
├── index.html         # Main HTML5 semantic page structure
├── README.md          # Codebase documentation
├── assets/
│   ├── css/
│   │   └── styles.css # Design tokens, layouts, fonts, and responsiveness
│   ├── js/
│   │   └── script.js  # Dynamic interactions, map, translations, and animations
│   └── images/
│       ├── hero-bg.png    # AI-generated elegant Algerian restaurant interior
│       ├── about-img.png  # AI-generated fresh olives and olive oil jar
│       ├── gallery-1.png  # Bourek Annabi presentation
│       ├── gallery-2.png  # Traditional Shorba Frik
│       ├── gallery-3.png  # Succulent Tajine Zitoun
│       ├── gallery-4.png  # Steaming Couscous Royal
│       ├── gallery-5.png  # Delicious layered Baklawa
│       └── gallery-6.png  # Traditional Algerian mint tea
```

---

## 🌟 Core Features

1. **Sticky & Glassmorphic Navigation**: A navigation bar that adapts on scroll, turning translucent green with a light blur and active section tracking.
2. **Dynamic Language Switch (English ⇄ Arabic)**:
   - Toggles language with a button in the navigation bar.
   - Saves language choice in the user's browser via `localStorage` so it persists on reload.
   - Automatically adapts document direction (`dir="rtl"` for Arabic, `dir="ltr"` for English) and toggles RTL-specific CSS overrides for alignment and placement.
3. **Menu Tab Switcher**: Users can swap between Starters, Main Dishes, and Desserts dynamically with zero delay.
4. **Scroll Reveal Animations**: Built with the modern `IntersectionObserver` API to slide and fade components into view as the user scrolls.
5. **Interactive Map**: Displays the restaurant location on Rue Didouche Mourad using CartoDB Voyager tiles and a custom-designed gold-ringed marker.
6. **WhatsApp Integration**: A direct WhatsApp ordering and booking button to connect users instantly with the restaurant.

---

## 🚀 How to Run Locally

Since this site is built with vanilla HTML, CSS, and JS:
1. Double-click `index.html` to open it in any web browser, or use a local development server (like VS Code's Live Server) to run it locally.
2. The interactive map relies on Leaflet JS loaded via CDN, so an active internet connection is recommended to render map tiles.
