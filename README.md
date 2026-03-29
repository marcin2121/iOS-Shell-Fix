# 🏗️ The Mobile-Shell Boilerplate (iOS PWA Fix)

A modern, professional architecture for **Next.js 15+** applications that ensures a rock-solid UI on mobile devices, specifically targeting **iOS Safari** and **Progressive Web Apps (PWA)**.

## 🚀 The Problem
Standard mobile web development often suffers from two major issues:
1. **Dynamic Toolbars**: Safari's address and navigation bars resize the viewport as you scroll, causing jumpy layouts.
2. **Keyboard Push**: On iOS, the virtual keyboard often "pushes" the entire page up, hiding headers and causing unwanted body scrolling.
3. **The `100vh` Lie**: In mobile browsers, `100vh` doesn't account for system bars, causing elements at the bottom to be cut off.

## 💡 The Solution: Dynamic Viewport Shell
This boilerplate implements an **In-App Shell** architecture using modern CSS units and flexbox logic:

- **`h-dvh` (Dynamic Viewport Height)**: The entire app is locked to the real, visible viewport. When the keyboard pops up, the `dvh` unit updates, and the internal scroll box shrinks automatically.
- **Fixed Shell + Internal Scroll**: The `Navbar` and `Footer` stay outside the scroll area, while the `main` content area handles scrolling independently.
- **Safe Area Management**: Uses `viewport-fit: cover` and `env(safe-area-inset-top/bottom)` to handle "notches" and home indicators on iPhones.
- **Scroll Lock**: Body scrolling is entirely blocked (`overflow: hidden`), preventing the "ruby-banding" effect.

## 🛠️ Key Files
- [`app/layout.tsx`](./app/layout.tsx): The main structural shell using `h-dvh`.
- [`app/globals.css`](./app/globals.css): Core CSS fixes for `overscroll-behavior`, `touch-scrolling`, and `safe-areas`.
- [`app/page.tsx`](./app/page.tsx): An interactive demo with a form to test keyboard behavior.

## ⚙️ Installation

```bash
# 1. Clone the repo
git clone https://github.com/[YOUR-USERNAME]/mobile-shell-pwa.git

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

## 📐 Requirements
- **TypeScript 5+**
- **Next.js 15+**
- **Tailwind CSS 4+** (Uses modern `@theme` logic)

## 📄 License
MIT

---
*Created by Antigravity AI for developer community.*
