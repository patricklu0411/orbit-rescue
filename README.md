# Orbit Rescue

Orbit Rescue is a polished browser arcade game built for the AP CSA Post-AP AI Coding Project. The player pilots a rescue drone, collects energy pods, dodges orbital debris, uses a dash ability, charges a blast attack, repairs shields, and tries to beat the saved high score.

## How to Run

Open `index.html` in a browser, or run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project Overview

The goal is to recover 10 energy pods or survive until the 3-minute mission timer reaches 0. The player can choose Easy, Medium, Hard, or Extreme mode before launch. The drone has a shield meter, a dash cooldown, combo scoring, charge pickups, a full-charge blast attack, particle effects, sound toggle, responsive controls, and separate saved best scores for each difficulty using `localStorage`.

## Controls

- Move: WASD or arrow keys
- Dash: Shift
- Blast: Space when charge reaches 100%
- Pause/resume: P or the Pause button
- Restart: R or the Reset button
- Mobile/touch: on-screen touch pad appears on small screens

## Difficulty Modes

- Easy: fewer meteors, slower spawns, lower shield damage.
- Medium: balanced default challenge.
- Hard: faster meteors, higher damage, higher score rewards.
- Extreme: dense meteor field, fastest spawns, highest score rewards.

## Industry-Level Improvements Added

- `requestAnimationFrame` game loop for smooth animation.
- Delta-time movement so gameplay speed stays consistent.
- Canvas rendering with layered parallax stars, nebula clouds, orbit lines, particles, shield rings, and screen shake.
- Clear game states: ready, running, paused, won, lost.
- Responsive layout for desktop and mobile.
- Keyboard-accessible buttons with focus-visible states.
- Reduced-motion awareness for particle count.
- Browser sound effects with a user-controlled sound toggle.
- Event log for visible feedback and presentation evidence.
- Separate saved best scores for each difficulty mode with `localStorage`.

## Files

- `index.html`: UI structure, HUD, canvas, overlay, controls, mission panel.
- `styles.css`: Responsive visual design and polished interface styling.
- `script.js`: Game engine, rendering, input, collisions, scoring, dash, charge blast, particles, sound, and saved score.
- `AI_PROCESS_LOG.md`: Required 5-entry AI process log.
- `CODE_DESIGN_EXPLANATION.md`: Required code design explanation.
- `PRESENTATION_SLIDES.md`: Presentation-ready slide outline and speaker notes.
- `FINAL_SUBMISSION_CHECKLIST.md`: Final checklist text ready to embed in slides.
- `INDUSTRY_UPGRADE_NOTES.md`: Notes on the upgraded design choices.

## Final Submission Checklist

- Working app/game: `index.html`
- Clear project title: Orbit Rescue
- Demo method: live browser demo
- AI process log: `AI_PROCESS_LOG.md`
- Code organization explanation: `CODE_DESIGN_EXPLANATION.md`
- Description of how AI helped: included in log and presentation
- Debugging/revision example: included in log, code explanation, and presentation
- Final reflection: included in presentation
