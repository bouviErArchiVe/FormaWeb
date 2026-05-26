# Forma — Stable Architecture Reset

## New Direction
The project is now structured for:
- incremental upgrades only,
- stable assets,
- reusable components,
- immersive systems separated by responsibility.

## Architecture
- components/
  - immersive/
  - layout/
  - ui/
- themes/
- data/
- styles/

## Rules
- Never replace App.jsx entirely again.
- Add features through components only.
- Assets remain inside /assets.
- Theme registry handled in themes/themes.js.
- Screenshot registry handled in data/screenshots.js.
- Textures handled in data/textures.js.

## Current Restored Systems
- immersive rotating wheel
- real screenshots
- premium layered lighting
- animated depth
- texture overlay
- separated theme architecture
- fluid transitions