# Codebase Index: realstate-3d

This document provides a high-level overview of the `realstate-3d` project, an interactive 3D real estate visualization built with Next.js and React Three Fiber.

## 🛠 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: JavaScript (ES6+)
- **3D Rendering**:
  - [Three.js](https://threejs.org/)
  - [React Three Fiber (R3F)](https://docs.pmnd.rs/react-three-fiber)
  - [React Three Drei](https://github.com/pmndrs/drei)
- **Animations**:
  - [Framer Motion](https://www.framer.com/motion/)
  - [GSAP (GreenSock Animation Platform)](https://greensock.com/gsap/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)

## 📁 Project Structure

```text
realstate-3d/
├── public/              # Static assets (SVGs, icons)
├── src/
│   └── app/             # Next.js App Router root
│       ├── components/  # React components (3D and UI)
│       │   ├── CameraController.jsx # (Redundant?) Camera logic
│       │   ├── Hotspot.jsx          # Interactive 3D labels
│       │   ├── Overlay.jsx          # 2D UI (Loader & Content)
│       │   └── PropertyScene.jsx    # Main 3D Canvas and Scene
│       ├── store/       # Zustand state management
│       │   └── useStore.js
│       ├── globals.css  # Global Tailwind styles
│       ├── layout.js    # Root layout with Geist fonts
│       └── page.js      # Main entry point
├── package.json         # Dependencies and scripts
└── next.config.mjs      # Next.js configuration
```

## 🧩 Core Components

### 1. `PropertyScene.jsx`
The heart of the 3D experience. It initializes the R3F `Canvas`, sets up the `Environment`, and renders the `PropertyModel`. It also contains a local `CameraController` that syncs camera movement with page scroll.

### 2. `Overlay.jsx`
Handles the 2D user interface.
- **Loader**: A smooth loading screen using `useProgress` from Drei and Framer Motion.
- **Content**: Defines the scrollable sections (Hero, Customization, CTA). It interacts with the Zustand store to allow users to change materials (e.g., floor material).

### 3. `Hotspot.jsx`
A reusable component for placing interactive HTML markers within the 3D scene. It pulses and opens a tooltip when clicked.

### 4. `CameraController.jsx`
There are two implementations of camera control:
- One inside `PropertyScene.jsx` (currently active via `page.js` -> `PropertyScene`).
- One standalone in `CameraController.jsx`.
*Note: The standalone file seems to be a template or a previous version.*

## 💾 State Management (`useStore.js`)

Uses **Zustand** to manage:
- `currentSection`: Tracks which part of the tour the user is viewing.
- `isMoving`: (Planned/Potential) Tracks if the camera is currently animating.
- *Note: `floorMaterial` and `setFloorMaterial` are used in components but currently missing from the store file (requires update).*

## 🚀 Getting Started

1. Install dependencies: `npm install`
2. Run locally: `npm run dev`
3. Build for production: `npm run build`
