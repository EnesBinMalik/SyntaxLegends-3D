# Syntax Legends 3D

**A React + Three.js showcase of five original 3D character concepts derived from programming languages (Python, Rust, JavaScript/V8, Dart/Flutter, C/C++), built with Vite, Tailwind CSS 4 and TypeScript.**

[![Live Demo](https://img.shields.io/badge/live-GitHub%20Pages-blue)](https://enesbinmalik.github.io/SyntaxLegends-3D/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Three.js](https://img.shields.io/badge/Three.js-0.187-000000?logo=threejs&logoColor=white)](https://threejs.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

## Features

- **Five original 3D character concepts** — `PYRO-AI`, `RUST-TITAN`, `V8-SPECTRE`, `FLUTTER-VALKYRIE` and `C-PRIME`, each mapped to a programming-language theme (Python, Rust, JavaScript/V8, Dart/Flutter, C/C++).
- **Ability kits** — every character exposes a passive ability plus two abilities and an ultimate, with slot/keybind hints (P/Q/E/R) and a tactical detail strip for the selected ability.
- **Interactive 3D relic stage** — a custom procedurally built relic rendered with Three.js: orbit/pan-less camera controls, studio / cinematic / neutral lighting presets, auto-rotation, exploded-view control, ability burst effects, reset camera, WebGL fallback for software rendering, and WebGL context-lost handling.
- **Character comparison** — an SVG role radar (5 axes: attack, defense, speed, control, support) plus a structured spec table for any two characters.
- **Character gallery** — full 3D concept art cards with a lightbox modal (Escape to close).
- **Responsive, keyboard-accessible UI** with sticky header navigation and smooth scrolling.

## Tech Stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite 8](https://vite.dev) + [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react)
- [Three.js 0.187](https://threejs.org) (`OrbitControls`, `RoomEnvironment`, `PMREMGenerator`)
- [Tailwind CSS 4](https://tailwindcss.com) via `@tailwindcss/vite`
- [lucide-react](https://lucide.dev) icons

## Getting Started

Prerequisites: **Node.js 20+** and npm.

```bash
npm install
npm run dev
```

Other scripts:

- `npm run build` — production build into `dist/`
- `npm run lint` — TypeScript type check (`tsc --noEmit`)

## Deployment

The included GitHub Actions workflow (`.github/workflows/deploy.yml`) installs dependencies, builds the project and publishes the `dist` folder as a GitHub Pages site.

## Controls (3D relic stage)

- Drag to orbit, scroll to zoom (OrbitControls).
- Press `H` to toggle the on-screen controls dock.
- Use the ability burst button to trigger the character's burst effect on the relic.

---

Developed & Engineered by Enes Öztürk
