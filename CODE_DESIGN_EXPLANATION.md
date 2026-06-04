# Code Design Explanation

## Language and Tool

I used HTML, CSS, and JavaScript because the project runs directly in a browser and could be hosted later as a web app. The game uses the Canvas API for custom drawing and animation.

## Main Parts of the Program

### `index.html`

This file creates the structure:

- Title and project description
- Start, pause, reset, and sound buttons
- HUD for score, pods, shield, combo, time, and best score
- Canvas where the game is drawn
- Overlay for start, pause, win, and loss messages
- Touch controls for smaller screens
- Mission information panel and event log

### `styles.css`

This file controls the design:

- Space-themed layout
- Responsive desktop/mobile grid
- HUD cards
- Polished buttons and focus states
- Canvas frame and overlay screen
- Small-screen touch control layout
- Reduced-motion support for interface transitions

### `script.js`

This file contains the game engine:

- `requestAnimationFrame` loop
- Delta-time movement
- Player acceleration, friction, dash, and cooldown
- Pod collection and combo scoring
- Shield cells
- Charge cores and full-charge blast ability
- Moving debris obstacles
- Collision detection
- Particle effects, screen shake, and flash feedback
- Sound effects with a sound toggle
- Separate best score saving for each difficulty with `localStorage`

## How the User Interacts With the Project

The user starts the mission, moves the drone with WASD or arrow keys, dashes with Shift, fires a blast with Space when charge reaches 100%, pauses with P, and restarts with R. The player collects cyan pods, green shield cells, and yellow charge cores while avoiding red debris. On small screens, a touch pad appears.

## How the Code Responds to the User

Keyboard input is stored in a `Set` named `keys`. Touch input is stored in `touchKeys`. Each animation frame, `updatePlayer()` checks those sets and changes the player's velocity. The code uses acceleration and friction so the ship feels smoother than fixed-step movement.

The `loop()` function uses `requestAnimationFrame`. It calculates `delta`, the amount of time since the last frame, so movement remains consistent even if frame rate changes.

## Important Variables and Functions

- `game`: Main object containing all current game state.
- `game.state`: Tracks ready, running, paused, won, and lost.
- `MODES`: Stores the difficulty settings for Easy, Medium, Hard, and Extreme.
- `selectedMode`: Tracks which mode the player chose before launch.
- `game.player`: Stores player position, velocity, shield, dash cooldown, and invulnerability.
- `game.pods`: Array of collectible energy pods.
- `game.debris`: Array of moving obstacles.
- `game.shieldCells`: Array of repair pickups.
- `game.chargeCores`: Array of charge pickups.
- `game.charge`: Tracks blast charge from 0% to 100%.
- `getBestScore()` and `saveBestScore()`: Read and write best scores separately for each difficulty.
- `resetGame()`: Creates a fresh mission.
- `startGame()`: Starts the game loop.
- `togglePause()`: Pauses or resumes the game.
- `update()`: Updates all gameplay systems.
- `updatePlayer()`: Handles movement and dash.
- `checkCollisions()`: Detects pod collection, shield cell pickup, charge pickup, and debris damage.
- `fireBlast()`: Uses full charge to destroy nearby debris around the ship.
- `draw()`: Renders the full scene to the canvas.
- `endGame()`: Handles win/loss screens and saves the best score for the current difficulty.

## How AI Helped

AI helped create the initial game, then helped revise it into a stronger version. It helped plan the game loop, collision detection, dash mechanic, particle effects, responsive interface, accessibility details, and final documentation.

## Troubleshooting Example

One issue was browser scrolling. Arrow keys and the Space key can scroll the webpage, which interferes with the game. The fix was to call `event.preventDefault()` for arrow keys and Space in the `keydown` event. Space was later changed from pause to the blast ability, and pause moved to P.

Another issue was repeated damage. Without an invulnerability timer, touching one debris object could drain the shield too quickly. The fix was `player.invulnerable`, which briefly prevents another collision hit after taking damage.

## Evidence of Revision

The first version was a simple collect-and-avoid game. The final version adds a 3-minute mission timer, gradually scaling debris spawning, combo scoring, dash ability, shield repair pickups, charge cores, a Space-bar blast attack, sound toggle, saved high score, parallax visuals, particles, screen shake, responsive layout, touch controls, and stronger presentation documentation.
