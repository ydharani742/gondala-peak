# Architecture overview

Gondola Peaks is a static browser game. `index.html` defines the interface, `style.css` provides layout and presentation, and `game.js` owns the canvas scene, level state, input, and animation.

The project has no build step or runtime package dependencies. Local play uses a browser directly or a static file server. Repository checks and tests are separate from the game runtime.

## Main runtime flow

1. The browser loads the HTML and stylesheet.
2. `game.js` initializes the canvas and level state.
3. Pointer input places, moves, or removes pylons.
4. The animation loop renders the terrain, route, and gondola.
5. The side panel and result dialogs reflect the current level.

Keep future runtime changes focused on these existing files unless a separate module is needed to improve maintainability.
