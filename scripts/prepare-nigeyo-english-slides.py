"""Generate the English portfolio PDF and JPEGs from the published Japanese deck."""

from pathlib import Path
import re

import pymupdf


PUBLIC = Path(__file__).resolve().parents[1] / "public"
JAPANESE = re.compile(r"[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]")

# Each entry gives the English text, its maximum width, and optional alignment
# or position adjustments in the source PDF's 1440 × 810 coordinate system.
TRANSLATIONS = [
    [("Saving lives among millions", 1130), ("of foreign residents in Japan", 1130)],
    [("October 16", 825), ("Off the Kuril Islands", 870), ("Magnitude 9.9", 825)],
    [("October 16", 825), ("Off the Kuril Islands", 830), ("Magnitude 9.9", 825)],
    [("Earthquake Early Warning", 565, "left", 81, 72),
     ("October 16", 365, "left", 81, 137), ("Magnitude 9.9", 485, "left", 81, 195),
     ("The alert overestimated the magnitude", 815, "left", 81, 766)],
    [("I might", 550), ("die.", 550)],
    [("Unlock your phone", 245, "center"), ("Find the app", 245, "center"),
     ("Open it", 245, "center"), ("Tap a button", 245, "center"),
     ("Send a notification instead", 1240, "center")],
    [("On the lock screen", 860)],
    [("On the lock screen", 860)],
    [('"What should I do right now?"', 860), ("See what to do on the lock screen", 860)],
    [("Demo by WoS", 980, "center")],
    [("The first action", 740), ("In a full-screen view", 720), ("", 0)],
    [("No need to open the app", 700), ("From the same lock screen,", 660),
     ("check in as safe", 650)],
    [("Find your evacuation site", 660), ("Before a quake hits", 670)],
    [("Foreign residents in Japan", 1040), ("About 4.28M", 1140, "center"),
     ("Immigration Services Agency of Japan | End of June 2026", 1100)],
    [("Before an earthquake,", 830), ("practice what to do", 960)],
    [("How it works", 1250), ("Lock screen: Shortcuts and Live Activity", 1250),
     ("Sending alerts", 275)],
    [("Images + short phrases", 710), ("= Easy to grasp", 710)],
    [("A few seconds", 820), ("of hesitation", 820),
     ("could cost", 655, "left", 81, 505), ("lives.", 325, "left", 81, 618)],
    [("Panic", 390, "center"), ("Know what to do", 975, "center"), ("×", 190, "left", 668, 248)],
    [("How nigeyo differs 1/2", 630), ("Guidance when", 680), ("a quake strikes", 690),
     ("Disaster apps: before and after a quake", 670),
     ('Early warning: "Brace for strong shaking"', 670),
     ("What should you do right now? Existing tools leave that unanswered.", 1280)],
    [("How nigeyo differs 2/2", 630), ("Make the first five seconds count", 1290),
     ("Show only what you need to know", 1220),
     ("The alert changes your wallpaper without opening the app", 1250),
     ("Delivered a fraction of a second after the early warning", 1250),
     ("Earthquake guidance for the first five seconds, right on your lock screen.", 1280)],
    [("When your first earthquake hits,", 1050), ("you'll know what to do.", 1010)],
]


def slide_lines(page):
    blocks = page.get_text("dict", flags=pymupdf.TEXTFLAGS_DICT & ~pymupdf.TEXT_PRESERVE_IMAGES)
    for block in blocks["blocks"]:
        for line in block.get("lines", []):
            text = "".join(span["text"] for span in line["spans"])
            if JAPANESE.search(text) or (page.number == 18 and text == "×"):
                yield line


def translate(page, translations):
    lines = list(slide_lines(page))
    if len(lines) != len(translations):
        raise ValueError(f"Unexpected text layout on page {page.number + 1}")

    for line in lines:
        page.add_redact_annot(line["bbox"], fill=False)
    page.apply_redactions(images=0, graphics=0, text=0)

    for line, (english, max_width, *placement) in zip(lines, translations, strict=True):
        if not english:
            continue
        span = line["spans"][0]
        rect = pymupdf.Rect(line["bbox"])
        font = "hebo"
        width_at_one_point = pymupdf.get_text_length(english, fontname=font, fontsize=1)
        size = min(span["size"], max_width / width_at_one_point)
        color = pymupdf.sRGB_to_pdf(span["color"])
        x, baseline = span["origin"]
        if placement and placement[0] == "center":
            x = (rect.x0 + rect.x1 - size * width_at_one_point) / 2
        if len(placement) == 3:
            _, x, baseline = placement
        page.insert_text((x, baseline), english, fontname=font, fontsize=size, color=color)


def main():
    output = PUBLIC / "slides" / "nigeyo-en"
    output.mkdir(parents=True, exist_ok=True)
    with pymupdf.open(PUBLIC / "nigeyo-slides.pdf") as document:
        for page, translations in zip(document, TRANSLATIONS, strict=True):
            translate(page, translations)
            image = page.get_pixmap(matrix=pymupdf.Matrix(1600 / 1440, 1600 / 1440))
            image.save(output / f"{page.number + 1:02}.jpg", jpg_quality=84)
        document.set_metadata({"title": "nigeyo | English presentation"})
        document.save(PUBLIC / "nigeyo-slides-en.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
