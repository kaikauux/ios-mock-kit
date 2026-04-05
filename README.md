# Glassframe

A modern iPhone-style mock kit and landing page demo built with React, TypeScript, and Vite.

The goal is simple: make browser-based mocks feel closer to current native iPhone UI without pretending to be a literal Apple SDK.

## What is in this repo

- A marketing-style landing page for the kit
- An interactive iPhone demo with 3 states: Capture, Schedule, and Briefing
- Reusable primitives for:
  - phone shell
  - status bar
  - nav bar
  - segmented control
  - glass cards
  - list rows
  - tab bar
- Railway-ready static deployment via Docker

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Component entry points

Core mock components live in:

- `src/components/ios.tsx`

The landing/demo page lives in:

- `src/App.tsx`

Global styling and tokens live in:

- `src/index.css`

## Product direction

If this turns into a released product, the next sensible moves are:

1. Split the reusable iOS primitives into a package.
2. Add a docs site with copy-paste examples.
3. Create themed starter screens by category.
4. Add dark mode and a larger token system.
5. Mirror the system in Figma.

## Railway deploy shape

This repo builds a static Vite app in Docker and serves `dist/` with Python's built-in HTTP server on `PORT`.
