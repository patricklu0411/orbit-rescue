# Final Submission Checklist

These items can be embedded into the final presentation.

## Working App, Game, or Interactive Program

Orbit Rescue is a working browser game in `index.html`. The player chooses Easy, Medium, Hard, or Extreme mode, controls a rescue drone, collects 10 energy pods or survives the full timer, avoids orbital debris, uses a dash ability, collects charge cores, fires a Space-bar blast at full charge, repairs shield damage, and can reach a win or loss screen.

## Clear Project Title

Orbit Rescue

## Way to Demo the Project

Open `index.html` in a browser, or use the local server:

```text
http://localhost:8000
```

## AI Process Log

The AI process log is in `AI_PROCESS_LOG.md`. It includes 5 entries with prompts, what AI gave me, what worked, what needed fixing, and what I learned.

## Short Explanation of Code Organization

- `index.html`: Page structure, HUD, buttons, canvas, overlay, touch controls, and mission panel.
- `styles.css`: Visual design, responsive layout, buttons, HUD, canvas frame, and mobile controls.
- `script.js`: Game loop, player movement, dash, blast charge, collision detection, scoring, shield system, particles, sound, and saved best scores for each difficulty.

## Description of How AI Helped

AI helped create the first version of the game and then helped revise it into a more polished project. It helped with the canvas game loop, smoother controls, collision detection, dash mechanic, combo scoring, shield pickups, visual effects, responsive design, and written documentation.

## Specific Debugging or Revision Example

One bug was that arrow keys and Space could scroll the browser page during gameplay. I fixed this by using `event.preventDefault()` for those keys in the keyboard input handler.

Another revision was adding `player.invulnerable` after debris collisions. Without this, one collision could drain the shield too quickly because the player could be hit repeatedly in a single moment.

## Final Reflection

This project taught me that AI can generate code quickly, but it does not replace programming knowledge. I still needed to test the project, find bugs, decide which features improved the user experience, revise prompts, and understand the code well enough to explain how the project works.
