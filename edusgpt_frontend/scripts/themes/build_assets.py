"""Render one EdusGPT theme from ImageGen atlases and a JSON brief."""
import argparse
import json
from math import pi, sin
from pathlib import Path
import re

from PIL import Image, ImageColor, ImageDraw, ImageFilter, ImageFont, ImageOps


PUBLIC = Path(__file__).resolve().parents[2] / "public"
ROLES = ("brand", "player", "create", "library", "quiz", "flashcards")
STATES = ("idle", "walk", "sleep", "working", "celebrate", "error")
WARNING = {"alert-circle", "triangle-alert", "alert-triangle", "circle-x", "x-circle", "flame", "streak", "trash2"}
SUCCESS = {"circle-check", "check", "shield"}
RESAMPLE = Image.Resampling.LANCZOS


def grid_edges(alpha, count):
    # Find the clearest nearby gutter to tolerate slight placement drift.
    occupied = alpha.point(lambda value: 255 if value >= 64 else 0)
    width, height = occupied.size
    edges = [0]
    for i in range(1, count):
        target = round(width * i / count)
        radius = max(1, width // 22)
        def score(x):
            strip = occupied.crop((x - 1, 0, x + 2, height))
            return strip.histogram()[255], abs(x - target)
        edges.append(min(range(target - radius, target + radius + 1), key=score))
    return edges + [width]


def split_atlas(atlas):
    alpha = atlas.getchannel("A")
    if alpha.histogram()[0] < atlas.width * atlas.height * 0.05:
        raise ValueError("The 3 × 3 atlas needs transparent background and gutters.")
    xs = grid_edges(alpha, 3)
    ys = grid_edges(alpha.transpose(Image.Transpose.TRANSPOSE), 3)
    tiles = []
    for row in range(3):
        for col in range(3):
            tile = atlas.crop((xs[col], ys[row], xs[col + 1], ys[row + 1]))
            mask = tile.getchannel("A").point(lambda value: 255 if value >= 24 else 0)
            bounds = mask.getbbox()
            if not bounds or min(bounds[2] - bounds[0], bounds[3] - bounds[1]) < 20:
                raise ValueError(f"Missing silhouette in atlas row {row + 1}, column {col + 1}.")
            tiles.append(tile.crop(bounds))
    return tiles


def save_webp(image, path):
    image.save(path, quality=87, method=5)


def themed_icon(source, colors, role):
    dark, middle, light, detail = [ImageColor.getrgb(color) for color in colors]
    signal = (210, 85, 65) if role in WARNING else (60, 158, 100) if role in SUCCESS else None
    if signal:
        middle = tuple(round(value * 0.3 + accent * 0.7) for value, accent in zip(middle, signal))
    matte = source.convert("RGBA")
    matte.thumbnail((88, 88), RESAMPLE)
    colored = ImageOps.colorize(matte.convert("L"), dark, light, middle, midpoint=143).convert("RGBA")
    # Tint warm details without changing the source silhouette or its alpha.
    for y in range(matte.height):
        for x in range(matte.width):
            red, green, blue, alpha = matte.getpixel((x, y))
            if red - blue > 43 and green > 55 and alpha:
                base = colored.getpixel((x, y))
                color = tuple(round(value * 0.72 + tint * 0.28) for value, tint in zip(base, detail))
                colored.putpixel((x, y), (*color, alpha))
    colored.putalpha(matte.getchannel("A"))
    return colored


def place_sprite(base, sprite, x, floor_y, bounds, angle=0):
    scaled = ImageOps.contain(sprite, bounds, RESAMPLE)
    scaled = scaled.rotate(angle, resample=Image.Resampling.BICUBIC, expand=True)
    base.alpha_composite(scaled, (round(x - scaled.width / 2), round(floor_y - scaled.height)))


def draw_pose(sprite, state, phase, colors):
    canvas = Image.new("RGBA", (224, 200))
    draw = ImageDraw.Draw(canvas)
    wave = sin(phase * 2 * pi)
    double = sin(phase * 4 * pi)
    draw.ellipse((50, 175, 174, 184), fill=(*ImageColor.getrgb(colors["accent"]), 100))
    x, y, height, angle = 112, 96 + 2 * wave, 144, 2 * wave
    if state == "walk":
        x, angle, y = x + 18 * wave, 6 * wave, y - 6 * abs(double)
    elif state == "sleep":
        height, angle, y = 125, 15 + 2 * wave, 116 + 2 * wave
        draw.text((165, 58 - 4 * wave), "zZ", fill=colors["ink"], font=ImageFont.load_default(size=15))
    elif state == "working":
        angle, y = -6 + 2 * wave, y + 4
        draw.rounded_rectangle((159, 101, 193, 127), radius=5, fill=colors["paper"], outline=colors["accent"])
        draw.line((165, 111, 174 + int(12 * phase), 111), fill=colors["accent"], width=2)
    elif state == "celebrate":
        y, angle = y - 14 * abs(wave), 5 * wave
        for x_pos, y_pos in ((42, 55), (179, 61), (55, 93), (169, 27)):
            draw.regular_polygon((x_pos, y_pos - wave * 5, 4), 4, fill=colors["accent"])
    elif state == "error":
        angle = 7 * sin(phase * 6 * pi)
        draw.text((171, 52), "!", fill="#b64840", font=ImageFont.load_default(size=26))
    place_sprite(canvas, sprite, x, y + height / 2, (164, height), angle)
    return canvas


def draw_lesson(sprite, frame, colors):
    width, height = 400, 225
    canvas = Image.new("RGBA", (width, height), colors["room"])
    draw = ImageDraw.Draw(canvas)
    draw.rectangle((0, 182, width, height), fill=colors["floor"])
    draw.rounded_rectangle((123, 23, 385, 183), radius=14, fill=colors["paper"], outline=colors["accent"], width=3)
    for x in (155, 351):
        draw.line((x, 183, x, 197), fill=colors["accent"], width=4)
    draw.line((145, 150, 365, 150), fill=colors["accent"], width=2)
    draw.ellipse((27, 195, 113, 203), fill=colors["floor"], outline=colors["accent"])
    travel = max(0, min(1, (frame - 27) / 39))
    x = 167 + round(131 * travel ** 1.6)
    draw.rounded_rectangle((x, 126, x + 41, 145), radius=5, fill=colors["accent"])
    for wheel in (x + 9, x + 32):
        draw.ellipse((wheel - 5, 140, wheel + 5, 150), fill=colors["ink"])
    if 16 <= frame < 66:
        edge = min(349, x + 40)
        draw.line((edge, 115, edge + 14, 115), fill=colors["accent"], width=2)
        draw.polygon(((edge + 14, 111), (edge + 19, 115), (edge + 14, 119)), fill=colors["accent"])
    font = ImageFont.load_default(size=26)
    if frame < 49:
        draw.text((254, 71), "F", anchor="mm", font=font, fill=colors["ink"])
    else:
        # Draw the multiplication sign so the formula also works with Pillow's bundled font.
        left = "F = m"
        start = 254 - (draw.textlength(left, font=font) + 28 + draw.textlength("a", font=font)) / 2
        draw.text((start, 71), left, anchor="lm", font=font, fill=colors["ink"])
        cross = start + draw.textlength(left, font=font) + 14
        draw.line((cross - 5, 66, cross + 5, 76), fill=colors["ink"], width=2)
        draw.line((cross - 5, 76, cross + 5, 66), fill=colors["ink"], width=2)
        draw.text((cross + 14, 71), "a", anchor="lm", font=font, fill=colors["ink"])
    place_sprite(canvas, sprite, 70 + 3 * sin(frame * 0.17), 190 + 4 * sin(frame * 0.24),
                 (100, 126), 4 * sin(frame * 0.15))
    return canvas


def save_gif(frames, path, duration, transparent=False):
    # A shared palette prevents colors from flickering between frames.
    first = frames[0]
    strips = Image.new("RGB", (first.width * 4, first.height * 3))
    for index in range(12):
        frame = frames[round(index * (len(frames) - 1) / 11)]
        strips.paste(frame.convert("RGB"), (index % 4 * first.width, index // 4 * first.height))
    palette = strips.quantize(colors=95)
    indexed = []
    for frame in frames:
        cell = frame.convert("RGB").quantize(palette=palette, dither=Image.Dither.NONE)
        if transparent:
            cell.paste(127, mask=frame.getchannel("A").point(lambda alpha: 255 if alpha < 128 else 0))
        indexed.append(cell)
    options = {"transparency": 127, "disposal": 2, "loop": 0} if transparent else {}
    indexed[0].save(path, save_all=True, append_images=indexed[1:], duration=duration, optimize=True, **options)
    with Image.open(path) as gif:
        total = sum((gif.seek(i) or gif.info["duration"]) for i in range(gif.n_frames))
        if gif.n_frames < 2 or total != duration * len(frames):
            raise ValueError(f"Unexpected render duration in {path.name}: {total} ms")


def render(brief_path):
    brief = json.loads(brief_path.read_text(encoding="utf-8"))
    theme = brief["id"]
    if not re.fullmatch(r"[a-z][a-z0-9]*(?:-[a-z0-9]+)*", theme) or theme == "classic":
        raise ValueError("Choose a non-classic kebab-case theme ID.")
    with Image.open(brief_path.parent / brief["atlas"]) as atlas:
        sprite, top, bottom, *role_icons = split_atlas(atlas.convert("RGBA"))
    with Image.open(brief_path.parent / brief["covers"]) as cover_sheet:
        covers = cover_sheet.convert("RGB")
    rows, row = brief.get("coverRows", 1), brief.get("coverRow", 0)
    if rows not in (1, 2) or not 0 <= row < rows:
        raise ValueError("The cover sheet needs one or two rows and a valid zero-based row index.")
    for color in [*brief["iconColors"], *brief["boardColors"].values()]:
        ImageColor.getrgb(color)

    originals = PUBLIC / "illustrated-icons"
    icon_dir = originals / "themes" / theme
    icon_dir.joinpath("glyphs").mkdir(parents=True, exist_ok=True)
    sources = [*originals.glob("*.webp"), *originals.glob("glyphs/*.webp")]
    for original in sources:
        with Image.open(original) as source:
            image = themed_icon(source, brief["iconColors"], original.stem)
        save_webp(image, icon_dir / original.relative_to(originals))
    for role, image in zip(ROLES, role_icons):
        image.thumbnail((102, 102), RESAMPLE)
        tile = Image.new("RGBA", (112, 112))
        tile.alpha_composite(image, ((112 - image.width) // 2, (112 - image.height) // 2))
        save_webp(tile, icon_dir / f"{role}.webp")

    cover_dir = PUBLIC / "samples" / "themes" / theme
    cover_dir.mkdir(parents=True, exist_ok=True)
    for column, role in enumerate(("push-cart", "pattern-cards")):
        left, right = [round(covers.width * edge / 2) for edge in (column, column + 1)]
        upper, lower = [round(covers.height * edge / rows) for edge in (row, row + 1)]
        tile = covers.crop((left + 3, upper + 3, right - 3, lower - 3))
        size = (720, 480)
        backdrop = ImageOps.fit(tile, size).filter(ImageFilter.GaussianBlur(14))
        image = ImageOps.contain(tile, size, RESAMPLE)
        backdrop.paste(image, ((720 - image.width) // 2, (480 - image.height) // 2))
        save_webp(backdrop, cover_dir / f"{role}.webp")

    ornaments = PUBLIC / "themes"
    ornaments.mkdir(parents=True, exist_ok=True)
    for role, image in zip(("top", "bottom"), (top, bottom)):
        image.thumbnail((380, 380), RESAMPLE)
        save_webp(image, ornaments / f"{theme}-{role}.webp")

    mascot_dir = PUBLIC / "mascot" / theme
    mascot_dir.mkdir(parents=True, exist_ok=True)
    sprite.thumbnail((310, 310), RESAMPLE)
    colors = brief["boardColors"]
    for state in STATES:
        frames = [draw_pose(sprite, state, index / 16, colors) for index in range(16)]
        if state == "idle":
            save_webp(frames[0], mascot_dir / "poster.webp")
        save_gif(frames, mascot_dir / f"{state}.gif", 90, transparent=True)
    lesson_frames = [draw_lesson(sprite, index, colors) for index in range(100)]
    save_webp(lesson_frames[61], mascot_dir / "teaching.webp")
    save_gif(lesson_frames, mascot_dir / "teaching.gif", 100)
    print(f"{theme}: {len(list(icon_dir.rglob('*.webp')))} icons, 2 covers, 2 ornaments and 7 GIFs.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("brief", type=Path, nargs="+")
    for path in parser.parse_args().brief:
        render(path)
