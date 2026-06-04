# AI Process Log

## Entry 1

**Prompt I used:** Create a browser-based arcade game for an AP CSA AI coding project. It should use HTML, CSS, JavaScript, and a canvas.

**What AI gave me:** AI helped create a first working game with a player, collectibles, obstacles, score, shield health, and a win/loss condition.

**What worked well:** The game was playable and met the basic project requirement for an interactive program.

**What did not work or needed fixing:** The first version looked too simple and did not feel like a polished product.

**What I changed or asked next:** I asked for an upgraded version using stronger visual design, particles, better controls, and more complete game systems.

**What I learned:** A working program can still need major revision before it feels complete to a user.

## Entry 2

**Prompt I used:** Find industry-level frontend and game-development practices that would make this project better.

**What AI gave me:** AI identified several useful ideas: `requestAnimationFrame`, delta-time movement, visual feedback, game states, responsive layout, keyboard accessibility, and avoiding unnecessary DOM changes during gameplay.

**What worked well:** These ideas gave the project a clear upgrade direction instead of randomly adding features.

**What did not work or needed fixing:** Not every professional idea made sense for a small school project. A full game engine or build system would be too much.

**What I changed or asked next:** I kept the project dependency-free but applied the practices that fit a browser canvas game.

**What I learned:** Professional design is partly about choosing the right level of complexity.

## Entry 3

**Prompt I used:** Upgrade the game so it has better visual feedback and more interactive gameplay.

**What AI gave me:** AI helped add parallax stars, nebula backgrounds, orbit lines, particle bursts, screen shake, shield rings, dash trails, combo scoring, shield cells, and a mission timer.

**What worked well:** The game became more exciting to demo because the player gets immediate feedback for collecting pods, dashing, and taking damage.

**What did not work or needed fixing:** Too many animated effects can become distracting or hurt performance.

**What I changed or asked next:** I kept the effects lightweight and added reduced-motion awareness to lower the particle count for users who prefer less motion.

**What I learned:** Visual polish should support gameplay instead of just decorating the screen.

## Entry 4

**Prompt I used:** Improve controls and make the game easier to demo on different devices.

**What AI gave me:** AI helped add WASD, arrow keys, Shift dash, Space pause, R restart, clickable buttons, and a small-screen touch pad.

**What worked well:** The game can be demonstrated with keyboard or on-screen controls.

**What did not work or needed fixing:** Arrow keys and Space can trigger browser scrolling instead of only controlling the game.

**What I changed or asked next:** I added `event.preventDefault()` for those keys during gameplay input.

**What I learned:** User input has to be tested in the actual browser, not only by reading the code.

## Entry 5

**Prompt I used:** Update all assignment materials so the final submission explains the upgraded project clearly.

**What AI gave me:** AI helped revise the README, code explanation, process log, and presentation outline.

**What worked well:** The written materials now match the actual project features and assignment rubric.

**What did not work or needed fixing:** Some explanations were too broad at first and needed specific examples from the game.

**What I changed or asked next:** I added details about the game loop, collision detection, dash cooldown, saved high score, visual feedback, and debugging examples.

**What I learned:** Even if AI helps write the code, I still need to understand the design well enough to explain it in class.
