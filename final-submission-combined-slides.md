# Orbit Rescue Final Submission Slides

## Slide 1: Required Project Evidence

**AI Process Log:** I kept a 5-entry log showing my prompts, what AI generated, what worked, what needed fixing, and what I learned.

**Short Explanation of Code Organization:** The project uses HTML for structure, CSS for design, and JavaScript for the game loop, controls, scoring, collisions, and effects.

**Description of How AI Helped:** AI helped create the first version, then helped revise movement, collision detection, visual effects, saved high score, and documentation.

**Specific Debugging or Revision Example:** I fixed keyboard scrolling with `event.preventDefault()` and added invulnerability so one debris hit would not drain the shield instantly.

**Final Reflection:** This project taught me that AI can build quickly, but the programmer still needs to guide it, test the result, debug issues, and understand the code well enough to explain it.

## Slide 2: AI Process Log Entry 1

**Prompt I Used:** Create a browser-based arcade game for an AP CSA AI coding project using HTML, CSS, JavaScript, and canvas.

**What AI Gave Me:** A first working game with a player, collectibles, obstacles, score, shield health, and win/loss conditions.

**What Worked:** The basic game was playable and met the assignment requirement for an interactive program.

**What Needed Fixing:** The first version looked too simple and did not feel polished enough for a final demo.

**What I Changed / Learned:** I asked for a stronger visual direction with better controls and effects. I learned that a working program still needs revision before it feels complete.

## Slide 3: AI Process Log Entry 2

**Prompt I Used:** Find industry-level frontend and game-development practices that would make this project better.

**What AI Gave Me:** Ideas like requestAnimationFrame, delta-time movement, visual feedback, game states, responsive layout, and keyboard accessibility.

**What Worked:** The research gave the upgrade a clear direction instead of just adding random features.

**What Needed Fixing:** Some professional ideas, like a full game engine or build system, would be too much for this assignment.

**What I Changed / Learned:** I kept the project dependency-free but applied the useful practices. I learned that professional design means choosing the right amount of complexity.

## Slide 4: AI Process Log Entry 3

**Prompt I Used:** Upgrade the game so it has better visual feedback and more interactive gameplay.

**What AI Gave Me:** Parallax stars, nebula backgrounds, orbit lines, particle bursts, screen shake, shield rings, dash trails, combo scoring, shield cells, and a timer.

**What Worked:** The game became more exciting because collecting, dashing, and taking damage all produce immediate feedback.

**What Needed Fixing:** Too many animated effects could distract the player or hurt performance.

**What I Changed / Learned:** I kept effects lightweight and added reduced-motion awareness. I learned that visuals should support gameplay, not just decorate it.

## Slide 5: AI Process Log Entry 4

**Prompt I Used:** Improve controls and make the game easier to demo on different devices.

**What AI Gave Me:** WASD, arrow keys, Shift dash, Space pause, R restart, clickable buttons, and a small-screen touch pad.

**What Worked:** The project can now be demonstrated with keyboard, mouse, or touch controls.

**What Needed Fixing:** Arrow keys and Space could scroll the browser page instead of only controlling the game.

**What I Changed / Learned:** I added `event.preventDefault()` for those keys. I learned that input has to be tested in the actual browser.

## Slide 6: AI Process Log Entry 5

**Prompt I Used:** Update all assignment materials so the final submission explains the upgraded project clearly.

**What AI Gave Me:** Revisions to the README, code explanation, process log, final checklist, and presentation outline.

**What Worked:** The written materials now match the game features and the assignment rubric.

**What Needed Fixing:** Some explanations were too broad and needed specific examples from the actual project.

**What I Changed / Learned:** I added details about the game loop, collisions, dash cooldown, high score, visual feedback, and debugging. I learned that I need to understand AI-assisted code well enough to explain it.
