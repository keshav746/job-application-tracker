# Lift Simulator

A standalone React + Vite lift simulation (6 floors: Ground to 5).

## Run locally

1. Install Node.js (18 or newer).
2. Open a terminal in this `lift-simulator` folder.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Features

- Six-floor animated lift shaft
- Floor request buttons
- Automatic UP/DOWN movement
- Pending request queue
- Automatic door opening and closing
- Current floor and direction indicators
- Start, pause, and reset controls
- Responsive layout

## Add to an existing React application

This folder is a standalone runnable project. To merge it into an existing React app, copy `src/App.jsx` and `src/styles.css` into that app's source folder, then import and render the component from your app's router or navigation. Install the icon dependency with `npm install lucide-react` if it is not already present. Do not replace your existing `package.json`, entry point, or main app component.
