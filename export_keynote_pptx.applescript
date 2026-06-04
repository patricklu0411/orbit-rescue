set outputPath to POSIX file "/Users/patrick/Downloads/Orbit Rescue - Presentation Slides.pptx"

set slideTitles to {¬
	"Required Project Evidence", ¬
	"Building the First Version", ¬
	"Researching Better Game Design", ¬
	"Adding Visual Feedback", ¬
	"Improving Controls", ¬
	"Preparing the Final Submission"}

set slideSubtitles to {¬
	"Orbit Rescue Final Submission", ¬
	"AI Process Log • Entry 1", ¬
	"AI Process Log • Entry 2", ¬
	"AI Process Log • Entry 3", ¬
	"AI Process Log • Entry 4", ¬
	"AI Process Log • Entry 5"}

set slideCardTitles to {¬
	{"AI Process Log", "Code Organization", "How AI Helped", "Debugging and Revision", "Final Reflection"}, ¬
	{"Prompt I Used", "What AI Gave Me", "What Worked", "What Needed Fixing", "What I Changed / Learned"}, ¬
	{"Prompt I Used", "What AI Gave Me", "What Worked", "What Needed Fixing", "What I Changed / Learned"}, ¬
	{"Prompt I Used", "What AI Gave Me", "What Worked", "What Needed Fixing", "What I Changed / Learned"}, ¬
	{"Prompt I Used", "What AI Gave Me", "What Worked", "What Needed Fixing", "What I Changed / Learned"}, ¬
	{"Prompt I Used", "What AI Gave Me", "What Worked", "What Needed Fixing", "What I Changed / Learned"}}

set slideCardBodies to {¬
	{"I kept a 5-entry log showing my prompts, what AI generated, what worked, what needed fixing, and what I learned.", "The project uses HTML for structure, CSS for design, and JavaScript for the game loop, controls, scoring, collisions, and effects.", "AI helped create the first version, then helped revise movement, collision detection, visual effects, saved high score, and documentation.", "I fixed keyboard scrolling with preventDefault and added invulnerability so one debris hit would not drain the shield instantly.", "AI can build quickly, but the programmer still needs to guide it, test the result, debug issues, and understand the code well enough to explain it."}, ¬
	{"Create a browser-based arcade game for an AP CSA AI coding project using HTML, CSS, JavaScript, and canvas.", "A first working game with a player, collectibles, obstacles, score, shield health, and win/loss conditions.", "The basic game was playable and met the assignment requirement for an interactive program.", "The first version looked too simple and did not feel polished enough for a final demo.", "I asked for a stronger visual direction with better controls and effects. I learned that a working program still needs revision before it feels complete."}, ¬
	{"Find industry-level frontend and game-development practices that would make this project better.", "Ideas like requestAnimationFrame, delta-time movement, visual feedback, game states, responsive layout, and keyboard accessibility.", "The research gave the upgrade a clear direction instead of just adding random features.", "Some professional ideas, like a full game engine or build system, would be too much for this assignment.", "I kept the project dependency-free but applied the useful practices. I learned that professional design means choosing the right amount of complexity."}, ¬
	{"Upgrade the game so it has better visual feedback and more interactive gameplay.", "Parallax stars, nebula backgrounds, orbit lines, particle bursts, screen shake, shield rings, dash trails, combo scoring, shield cells, and a timer.", "The game became more exciting because collecting, dashing, and taking damage all produce immediate feedback.", "Too many animated effects could distract the player or hurt performance.", "I kept effects lightweight and added reduced-motion awareness. I learned that visuals should support gameplay, not just decorate it."}, ¬
	{"Improve controls and make the game easier to demo on different devices.", "WASD, arrow keys, Shift dash, Space pause, R restart, clickable buttons, and a small-screen touch pad.", "The project can now be demonstrated with keyboard, mouse, or touch controls.", "Arrow keys and Space could scroll the browser page instead of only controlling the game.", "I added event.preventDefault() for those keys. I learned that input has to be tested in the actual browser."}, ¬
	{"Update all assignment materials so the final submission explains the upgraded project clearly.", "Revisions to the README, code explanation, process log, final checklist, and presentation outline.", "The written materials now match the game features and the assignment rubric.", "Some explanations were too broad and needed specific examples from the actual project.", "I added details about the game loop, collisions, dash cooldown, high score, visual feedback, and debugging. I learned that I need to understand AI-assisted code well enough to explain it."}}

using terms from application "Keynote"

on addTextBox(theSlide, theText, x, y, w, h, fontSize, fontColor, isBold)
	tell application "Keynote"
		tell theSlide
			set t to make new text item with properties {object text:theText, position:{x, y}, width:w, height:h}
			tell object text of t
				set font to "Arial"
				set size to fontSize
			end tell
			return t
		end tell
	end tell
end addTextBox

on addCard(theSlide, cardTitle, cardBody, x, y, w, h)
	tell application "Keynote"
		tell theSlide
			set bg to make new shape with properties {position:{x, y}, width:w, height:h}
			tell bg
				set background color to {7, 17, 24}
				set opacity to 82
				set line color to {83, 130, 142}
				set line width to 1
			end tell
		end tell
	end tell
	my addTextBox(theSlide, cardTitle, x + 18, y + 15, w - 36, 28, 20, {255, 209, 102}, true)
	my addTextBox(theSlide, cardBody, x + 18, y + 49, w - 36, h - 58, 16, {207, 219, 224}, false)
end addCard

end using terms from

tell application "Keynote"
	activate
	set theDocument to make new document with properties {document theme:theme "Black", width:1280, height:720}
	tell theDocument
		repeat with i from 1 to count of slideTitles
			if i is 1 then
				set thisSlide to slide 1
			else
				set thisSlide to make new slide
			end if
			tell thisSlide
				delete every iWork item
				set backdrop to make new shape with properties {position:{0, 0}, width:1280, height:720}
				tell backdrop
					set background color to {7, 16, 24}
					set line color to {7, 16, 24}
				end tell
				set accentOne to make new shape with properties {position:{-170, -150}, width:460, height:330}
				tell accentOne
					set background color to {84, 229, 232}
					set opacity to 18
					set line color to {84, 229, 232}
					set line width to 0
				end tell
				set accentTwo to make new shape with properties {position:{950, 535}, width:430, height:260}
				tell accentTwo
					set background color to {255, 209, 102}
					set opacity to 14
					set line color to {255, 209, 102}
					set line width to 0
				end tell
				set ruleLine to make new shape with properties {position:{60, 135}, width:1120, height:2}
				tell ruleLine
					set background color to {84, 229, 232}
					set opacity to 65
					set line width to 0
				end tell
			end tell
			my addTextBox(thisSlide, item i of slideSubtitles, 60, 34, 820, 28, 15, {84, 229, 232}, true)
			my addTextBox(thisSlide, item i of slideTitles, 60, 64, 1060, 64, 40, {242, 247, 248}, true)
			set cardTitles to item i of slideCardTitles
			set cardBodies to item i of slideCardBodies
			my addCard(thisSlide, item 1 of cardTitles, item 1 of cardBodies, 60, 165, 550, 132)
			my addCard(thisSlide, item 2 of cardTitles, item 2 of cardBodies, 670, 165, 550, 132)
			my addCard(thisSlide, item 3 of cardTitles, item 3 of cardBodies, 60, 322, 550, 132)
			my addCard(thisSlide, item 4 of cardTitles, item 4 of cardBodies, 670, 322, 550, 132)
			my addCard(thisSlide, item 5 of cardTitles, item 5 of cardBodies, 60, 480, 1160, 130)
		end repeat
		export to outputPath as Microsoft PowerPoint
		close saving no
	end tell
end tell
