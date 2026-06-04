from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_AUTO_SHAPE_TYPE
from pptx.enum.text import PP_ALIGN, MSO_AUTO_SIZE
from pptx.util import Inches, Pt


OUT = Path("/Users/patrick/Downloads/Orbit Rescue - Presentation Slides.pptx")

SLIDES = [
    (
        "Required Project Evidence",
        "Orbit Rescue Final Submission",
        [
            ("AI Process Log", "I kept a 5-entry log showing my prompts, what AI generated, what worked, what needed fixing, and what I learned."),
            ("Code Organization", "The project uses HTML for structure, CSS for design, and JavaScript for the game loop, controls, scoring, collisions, and effects."),
            ("How AI Helped", "AI helped create the first version, then helped revise movement, collision detection, visual effects, saved high score, and documentation."),
            ("Debugging and Revision", "I fixed keyboard scrolling with preventDefault and added invulnerability so one debris hit would not drain the shield instantly."),
            ("Final Reflection", "AI can build quickly, but the programmer still needs to guide it, test the result, debug issues, and understand the code well enough to explain it."),
        ],
    ),
    (
        "Building the First Version",
        "AI Process Log - Entry 1",
        [
            ("Prompt I Used", "Create a browser-based arcade game for an AP CSA AI coding project using HTML, CSS, JavaScript, and canvas."),
            ("What AI Gave Me", "A first working game with a player, collectibles, obstacles, score, shield health, and win/loss conditions."),
            ("What Worked", "The basic game was playable and met the assignment requirement for an interactive program."),
            ("What Needed Fixing", "The first version looked too simple and did not feel polished enough for a final demo."),
            ("What I Changed / Learned", "I asked for a stronger visual direction with better controls and effects. I learned that a working program still needs revision before it feels complete."),
        ],
    ),
    (
        "Researching Better Game Design",
        "AI Process Log - Entry 2",
        [
            ("Prompt I Used", "Find industry-level frontend and game-development practices that would make this project better."),
            ("What AI Gave Me", "Ideas like requestAnimationFrame, delta-time movement, visual feedback, game states, responsive layout, and keyboard accessibility."),
            ("What Worked", "The research gave the upgrade a clear direction instead of just adding random features."),
            ("What Needed Fixing", "Some professional ideas, like a full game engine or build system, would be too much for this assignment."),
            ("What I Changed / Learned", "I kept the project dependency-free but applied the useful practices. I learned that professional design means choosing the right amount of complexity."),
        ],
    ),
    (
        "Adding Visual Feedback",
        "AI Process Log - Entry 3",
        [
            ("Prompt I Used", "Upgrade the game so it has better visual feedback and more interactive gameplay."),
            ("What AI Gave Me", "Parallax stars, nebula backgrounds, orbit lines, particle bursts, screen shake, shield rings, dash trails, combo scoring, shield cells, and a timer."),
            ("What Worked", "The game became more exciting because collecting, dashing, and taking damage all produce immediate feedback."),
            ("What Needed Fixing", "Too many animated effects could distract the player or hurt performance."),
            ("What I Changed / Learned", "I kept effects lightweight and added reduced-motion awareness. I learned that visuals should support gameplay, not just decorate it."),
        ],
    ),
    (
        "Improving Controls",
        "AI Process Log - Entry 4",
        [
            ("Prompt I Used", "Improve controls and make the game easier to demo on different devices."),
            ("What AI Gave Me", "WASD, arrow keys, Shift dash, Space pause, R restart, clickable buttons, and a small-screen touch pad."),
            ("What Worked", "The project can now be demonstrated with keyboard, mouse, or touch controls."),
            ("What Needed Fixing", "Arrow keys and Space could scroll the browser page instead of only controlling the game."),
            ("What I Changed / Learned", "I added event.preventDefault() for those keys. I learned that input has to be tested in the actual browser."),
        ],
    ),
    (
        "Preparing the Final Submission",
        "AI Process Log - Entry 5",
        [
            ("Prompt I Used", "Update all assignment materials so the final submission explains the upgraded project clearly."),
            ("What AI Gave Me", "Revisions to the README, code explanation, process log, final checklist, and presentation outline."),
            ("What Worked", "The written materials now match the game features and the assignment rubric."),
            ("What Needed Fixing", "Some explanations were too broad and needed specific examples from the actual project."),
            ("What I Changed / Learned", "I added details about the game loop, collisions, dash cooldown, high score, visual feedback, and debugging. I learned that I need to understand AI-assisted code well enough to explain it."),
        ],
    ),
]

BG = RGBColor(7, 16, 24)
PANEL = RGBColor(10, 24, 34)
CYAN = RGBColor(84, 229, 232)
GOLD = RGBColor(255, 209, 102)
TEXT = RGBColor(242, 247, 248)
MUTED = RGBColor(199, 214, 220)
LINE = RGBColor(83, 130, 142)


def set_text(shape, text, size, color, bold=False, align=PP_ALIGN.LEFT):
    shape.text = text
    frame = shape.text_frame
    frame.margin_left = Inches(0.08)
    frame.margin_right = Inches(0.08)
    frame.margin_top = Inches(0.04)
    frame.margin_bottom = Inches(0.04)
    frame.word_wrap = True
    frame.auto_size = MSO_AUTO_SIZE.TEXT_TO_FIT_SHAPE
    for paragraph in frame.paragraphs:
      paragraph.alignment = align
      paragraph.space_after = Pt(0)
      for run in paragraph.runs:
          run.font.name = "Arial"
          run.font.size = Pt(size)
          run.font.bold = bold
          run.font.color.rgb = color


def add_text(slide, text, x, y, w, h, size, color, bold=False, align=PP_ALIGN.LEFT):
    shape = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    set_text(shape, text, size, color, bold, align)
    return shape


def add_card(slide, title, body, x, y, w, h, body_size=15):
    box = slide.shapes.add_shape(
        MSO_AUTO_SHAPE_TYPE.ROUNDED_RECTANGLE,
        Inches(x),
        Inches(y),
        Inches(w),
        Inches(h),
    )
    box.fill.solid()
    box.fill.fore_color.rgb = PANEL
    box.line.color.rgb = LINE
    box.line.width = Pt(1.1)

    add_text(slide, title, x + 0.16, y + 0.12, w - 0.32, 0.28, 18, GOLD, True)
    add_text(slide, body, x + 0.16, y + 0.48, w - 0.32, h - 0.58, body_size, MUTED)


def add_background(slide):
    bg = slide.background
    bg.fill.solid()
    bg.fill.fore_color.rgb = BG

    glow = slide.shapes.add_shape(MSO_AUTO_SHAPE_TYPE.OVAL, Inches(-1.0), Inches(-0.9), Inches(4.1), Inches(2.8))
    glow.fill.solid()
    glow.fill.fore_color.rgb = CYAN
    glow.fill.transparency = 72
    glow.line.fill.background()

    glow2 = slide.shapes.add_shape(MSO_AUTO_SHAPE_TYPE.OVAL, Inches(10.0), Inches(5.3), Inches(3.7), Inches(2.1))
    glow2.fill.solid()
    glow2.fill.fore_color.rgb = GOLD
    glow2.fill.transparency = 78
    glow2.line.fill.background()

    rule = slide.shapes.add_shape(MSO_AUTO_SHAPE_TYPE.RECTANGLE, Inches(0.62), Inches(1.38), Inches(12.08), Inches(0.03))
    rule.fill.solid()
    rule.fill.fore_color.rgb = CYAN
    rule.fill.transparency = 25
    rule.line.fill.background()


def build():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]

    for title, subtitle, items in SLIDES:
        slide = prs.slides.add_slide(blank)
        add_background(slide)
        add_text(slide, subtitle.upper(), 0.62, 0.28, 9.0, 0.28, 12, CYAN, True)
        add_text(slide, title, 0.62, 0.64, 11.8, 0.62, 34, TEXT, True)

        add_card(slide, items[0][0], items[0][1], 0.62, 1.68, 5.65, 1.36)
        add_card(slide, items[1][0], items[1][1], 7.04, 1.68, 5.65, 1.36)
        add_card(slide, items[2][0], items[2][1], 0.62, 3.25, 5.65, 1.36)
        add_card(slide, items[3][0], items[3][1], 7.04, 3.25, 5.65, 1.36)
        add_card(slide, items[4][0], items[4][1], 0.62, 4.84, 12.07, 1.35, body_size=15)

        footer = slide.shapes.add_textbox(Inches(0.62), Inches(6.92), Inches(12.0), Inches(0.28))
        set_text(footer, "Orbit Rescue - AP CSA Post-AP AI Coding Project", 10, RGBColor(128, 158, 168), False, PP_ALIGN.RIGHT)

    prs.save(OUT)
    print(OUT)


if __name__ == "__main__":
    build()
