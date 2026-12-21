# Gondola Peaks

## Description

**Gondola Peaks** is a web development project designed to provide an engaging, interactive, and user-friendly digital experience. The project focuses on creating a clean and attractive interface with smooth navigation and responsive layouts that adapt to different screen sizes, including desktops, laptops, tablets, and mobile devices. It aims to deliver a simple yet effective user experience through well-structured code and modern web technologies. This repository contains the source code, project updates, improvements, bug fixes, and documentation, with continuous development to enhance the overall functionality, performance, and usability of the application.

An interactive alpine cable-car construction puzzle game built with HTML5 Canvas, CSS, and vanilla JavaScript. Place and adjust pylons across mountain valleys, manage cable sag and span limits, and guide passengers safely to the summit station.

## Features

- **10 Alpine Levels**: Progress through 10 handcrafted challenges featuring daytime peaks (Levels 1–5) and starlit night valleys (Levels 6–10).
- **Varied Terrain & Obstacles**: Build over changing valley contours with rivers, pine trees, alpine houses, and rocky outcrops.
- **Dynamic Wind Effects**: Encounter `CALM BREEZE`, `LIGHT WIND`, and `GUSTY WIND` conditions with animated wind streams and cabin sway.
- **Span & Clearance Mechanics**: Keep the cable high enough to clear the valley floor while keeping distances between pylons within each level's span limit so the cable doesn't snap.
- **Cost & Star Rating**: Each pylon costs `$80`. Complete routes efficiently within the level budget to earn up to 3 stars (`★★★`).
- **Responsive Design**: Adapts cleanly to desktop and mobile screens with touch/pointer support.

## How to Play

1. **Build Pylons**: With **Build pylon** selected, click or tap on the valley floor to place a pylon.
2. **Adjust Height**: Drag any pylon up or down to raise or lower the cable.
3. **Remove Pylons**: Select **Remove pylon** (or press `R`) and click/tap a pylon to remove it.
4. **Launch the Gondola**: Press **SEND THE GONDOLA** to test your route. If the cabin clears the ground and all cable spans hold, your passengers reach the summit!

### Controls

| Action | Control |
| --- | --- |
| Place pylon | Click / tap the valley floor |
| Adjust pylon height | Drag a pylon up or down |
| Remove pylon tool | Click **Remove pylon** or press `R` |
| Close help modal | Click `×` / **GOT IT** or press `Esc` |

## Project Structure

```text
.
├── index.html          # Game layout, HUD, side panel, and modals
├── style.css           # Responsive styling and alpine UI theme
├── game.js             # Canvas rendering, cable physics, levels, and controls
├── mobile-preview.png  # Mobile layout preview
└── wind-preview.png    # Wind effects preview
```

## Running Locally

No build tools or dependencies are required:

1. Open `index.html` directly in any modern web browser, **or**
2. Serve the directory with a local static server, for example:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Implementation Notes

- **Route endpoints**: The route begins and ends at fixed stations on opposite sides of the valley.
- **Pylon supports**: Player-placed pylons become cable supports between the two stations.
- **Cable shape**: The cable is interpolated between supports with a sag curve for each span.
- **Ground clearance**: Before a ride starts, the cabin path is checked at 101 points along the valley.
- **Span strength**: The longest distance between supports is compared with the current level's limit.
- **Construction cost**: Each player-placed pylon adds `$80` to the route cost.
- **Level budgets**: Levels 1–5 start with `$420`; Levels 6–10 start with `$500`.
- **Star thresholds**: Successful routes earn three stars below 40% of budget, two below 75%, or one otherwise.
- **Obstacle rotation**: The scenery changes in two-level pairs: river, trees, houses, rocks, then river again.
- **Day and night**: Levels 1–5 use daytime scenery; Levels 6–10 switch to a starlit palette.
- **Wind schedule**: The first four levels are calm; later levels vary between light and gusty wind.
- **Pylon spacing**: New pylons need a small minimum distance from existing supports.
- **Pylon dragging**: Pointer capture keeps a height adjustment active while the pointer moves.
- **Pylon removal**: Select the remove tool, then choose a support to delete it from the route.
- **Reset**: Reset clears the current route and lets you retry the same level.
- **Ride timing**: The gondola ride lasts a little longer on each successive level.
- **Terrain profile**: Each scene uses layered mountain silhouettes and a gently varied valley floor.
- **Canvas scaling**: Scene geometry adapts to the canvas size and device-pixel ratio.
- **Wind visuals**: Small animated streaks reflect the current weather condition.
- **Cabin motion**: Wind conditions also influence the gondola's gentle sway.
- **Keyboard shortcuts**: Press `R` to choose the remove tool or `Esc` to close the help dialog.
- **Journey completion**: Completing the final level opens a dialog with a play-again option.
- **Session state**: Level progress and pylon placement are kept in memory and restart when the page reloads.
- **Runtime dependencies**: The game uses browser APIs and vanilla JavaScript; no package installation is needed.
- **Interface semantics**: The canvas has an accessible label, and game notifications use a status region.
