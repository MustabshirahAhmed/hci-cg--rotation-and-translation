# Getting Started with Three.js: Keyboard Interaction Demo

## Overview

This project demonstrates a minimal Three.js scene with an icosahedron and wireframe overlay, controlled by keyboard interaction (rotation + translation). The focus is on human-computer interaction (HCI) for direct input response and visual feedback.

- Three.js scene in `index.js`
- `style.css` for full-window view and interaction UI
- `index.html` with import map for existing CDN Three modules

## Features

1. Mesh controls (key-driven, no continuous automatic animation)
   - `x`: rotate around X-axis (positive)
   - `X`: rotate around X-axis (negative)
   - `y`: rotate around Y-axis (positive)
   - `Y`: rotate around Y-axis (negative)
   - `z`: rotate around Z-axis (positive)
   - `Z`: rotate around Z-axis (negative)
2. Translation controls
   - `ArrowUp`: translate +Y
   - `ArrowDown`: translate -Y
   - `ArrowLeft`: translate -X
   - `ArrowRight`: translate +X
3. Key-press rendering only (no animation loop) with `renderScene()` update on input
4. `OrbitControls` still active for pointer/damping camera movement

## HCI Rules and Principles Applied

### 1. Feedback and Visibility
- Key presses yield immediate scene updates and visual motion.
- The scene updates only when user input occurs, making control states clear.

### 2. Consistency
- Standard key mapping uses intuitive letter-to-axis and arrow-to-direction associations.
- Positive/negative rotation is consistent with lower/uppercase variant convention.

### 3. Affordance and Learnability
- Controls are explicit and simple; users can easily test with one key at a time.
- `style.css` includes a ready-made overlay structure (`#help`) for human-readable controls hints.

### 4. Preventing Errors
- `event.preventDefault()` for arrow keys avoids browser scrolling side effects.
- Unmapped keys are ignored instead of causing glitches.

### 5. Minimalism and Focus
- No continuous animation reduces distraction, giving users clear control over every transform.
- Interaction state remains managed and predictable.

## Project structure

- `index.html` – HTML boilerplate and module imports
- `style.css` – stylesheet, `canvas` full-screen and background style
- `index.js` – scene setup, key listeners, transform logic, render function
- `README.md` – usage and HCI design explanation

## Running the project

1. Open `index.html` in a browser with module support (modern Chrome/Edge/Firefox).
2. Use keyboard controls listed above.
3. Optionally open Developer Console for runtime logs, errors.

## Notes

- This is a learning project for `rotation and translation` via keyboard; it can be extended with Z-axis translation (`PageUp` / `PageDown`), key-hold state update intervals, or UI label.
- Keep `OrbitControls` for camera manipulation while preserving explicit model transforms.
