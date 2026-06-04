# Orbit Rescue Presentation Slides

## Slide 1: Project Overview

**Title:** Orbit Rescue

I created a browser-based arcade rescue game. The player controls a drone, collects 10 energy pods or survives the full timer, avoids debris, uses a dash ability, charges a blast attack, repairs shields, and tries to beat the saved high score.

I chose this idea because it is easy to understand in a live demo, but it still shows real programming concepts like animation, collision detection, game state, arrays, keyboard input, difficulty modes, and saved data.

## Slide 2: Live Demo

Open `index.html`.

Show:

- Start screen
- Choosing Easy, Medium, Hard, or Extreme mode
- Movement with WASD or arrow keys
- Dash with Shift
- Collect yellow charge cores
- Blast nearby meteors with Space at 100% charge
- Collecting energy pods
- Combo score increasing
- Shield damage from debris
- Shield cell pickup
- Pause and restart controls
- Win/loss screen
- Saved best score

## Slide 3: AI Use Explanation

I used AI as my main coding partner. First, I asked for a basic JavaScript canvas game. Then I used follow-up prompts to improve the project with better visuals, smoother movement, dash, combo scoring, shield pickups, saved high score, sound effects, responsive design, and better documentation.

The most important part was revising. I tested the project, found problems, and asked for more specific improvements instead of accepting the first version.

## Slide 4: Code Design Explanation

The project uses:

- `index.html` for the page structure, HUD, buttons, canvas, overlay, and mission panel.
- `styles.css` for the visual design and responsive layout.
- `script.js` for the full game engine.

Important JavaScript systems:

- `game.state` controls ready, running, paused, won, and lost states.
- `MODES` stores the different difficulty settings.
- `requestAnimationFrame` runs the animation loop.
- `updatePlayer()` handles movement, friction, and dash.
- `checkCollisions()` handles pods, shield cells, charge cores, and debris damage.
- `fireBlast()` destroys nearby debris when the charge meter reaches 100%.
- `draw()` renders the space scene, player, collectibles, debris, and effects.
- `localStorage` saves separate best scores for each difficulty.

## Slide 5: Challenges and Revisions

One challenge was browser input. Arrow keys and Space can scroll the page, so I fixed that with `event.preventDefault()`. Later, I moved pause to P and made Space activate the charged blast.

Another challenge was repeated damage. If the player touched debris, the shield could drop too quickly. I fixed this with a short invulnerability timer after each hit.

A design challenge was making the game feel polished without making it too complicated. I added visual feedback like particles, screen shake, dash trails, HUD updates, sound effects, and an event log.

## Slide 6: Reflection

This project taught me that AI can create code quickly, but it works best when the programmer gives specific goals and tests the result. AI helped generate features, but I still had to guide the design, decide which ideas fit, check for bugs, and understand how the code works.

A programmer still needs coding knowledge because AI can give code that is incomplete, too complicated, or not matched to the project. Knowing the structure of the program makes it possible to debug, revise, and explain the final product.

## Slide 7: Final Submission Checklist

**Working app, game, or interactive program:**  
Orbit Rescue is a working browser game in `index.html`. The player moves a drone, collects pods, avoids debris, uses dash, charges a blast, repairs shield, and can win or lose.

**Clear project title:**  
Orbit Rescue

**Way to demo the project:**  
Open `index.html` in a browser, or use the local server at `http://localhost:8000`.

**AI process log:**  
The AI process log has 5 entries in `AI_PROCESS_LOG.md`, including prompts, what AI gave me, what worked, what needed fixing, and what I learned.

**Short explanation of code organization:**  
The project has three main code files: `index.html` builds the page, `styles.css` controls the visual design, and `script.js` runs the game logic.

**Description of how AI helped:**  
AI helped generate the first version, then helped revise the game with smoother controls, collision detection, dash, combo scoring, visual effects, saved high score, responsive layout, and documentation.

**Specific debugging or revision example:**  
Arrow keys and Space originally caused browser scrolling during gameplay. I fixed this by using `event.preventDefault()` in the keyboard input code. I also added an invulnerability timer so one debris collision would not instantly drain the whole shield.

**Final reflection:**  
This project taught me that AI is useful for quickly building and improving code, but the programmer still needs to give clear instructions, test features, debug problems, and understand the structure well enough to explain it.

## Reflection Questions

**1. What did you create, and why did you choose this idea?**  
I created Orbit Rescue, a browser arcade game. I chose it because it is interactive, clear to demo, and shows real programming concepts.

**2. What AI tool did you use, and how did it help you?**  
I used AI as a coding assistant. It helped generate the first version, add features, fix issues, improve design, and write documentation.

**3. What was your most useful prompt?**  
The most useful prompt was asking for industry-level improvements because it turned the project from a simple game into a polished one.

**4. What was one time AI gave you something that did not work?**  
The early controls did not fully handle browser scrolling from arrow keys and Space.

**5. How did you fix or improve your project?**  
I added `event.preventDefault()`, smoother movement, dash, combo scoring, shield cells, visual effects, saved high score, touch controls, and better documentation.

**6. What part of the code do you understand better now?**  
I understand the game loop better: input changes velocity, update functions move objects and check collisions, then draw functions render the new frame.

**7. What did this project teach you about the strengths and limits of AI in programming?**  
AI is strong at generating ideas and code quickly, but it needs human testing, specific prompts, and design judgment.

**8. Why does a programmer still need coding knowledge when using AI?**  
A programmer needs coding knowledge to guide AI, catch bugs, test features, simplify messy code, and explain how the project works.
