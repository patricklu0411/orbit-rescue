# Industry Upgrade Notes

These notes summarize the design choices used to make the project feel more like a polished web game.

## Practices Applied

- Use `requestAnimationFrame` for the animation loop.
- Use delta time so movement does not depend on exact frame rate.
- Keep the core game state in one object so the program is easier to reason about.
- Separate structure (`index.html`), styling (`styles.css`), and behavior (`script.js`).
- Use clear game states: ready, running, paused, won, lost.
- Add responsive layout so the project works on desktop and smaller screens.
- Add keyboard focus styles and keyboard controls.
- Add immediate feedback: particles, sound, screen shake, HUD updates, and event log messages.
- Add progression systems: timer, combo multiplier, shield pickups, dash cooldown, and high score.

## Why These Choices Matter

The goal was not just to add more code. The goal was to make every feature improve the user experience. The dash mechanic gives the player a skill-based escape option. The combo system rewards good play. The event log makes the game easier to explain during the presentation. The saved high score gives the game replay value.

## Sources Consulted

- MDN documentation on `requestAnimationFrame` and canvas animation.
- web.dev guidance on canvas and rendering performance.
- Game accessibility guidance emphasizing clear controls and keyboard accessibility.
