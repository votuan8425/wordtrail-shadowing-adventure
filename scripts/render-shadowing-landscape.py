"""Recompose the two restaurant videos without changing their audio or lesson timings.

Usage: python3 scripts/render-shadowing-landscape.py eating|reservation SOURCE OUTPUT_DIR
Requires ffmpeg and Pillow. Sources must be the original portrait videos.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageFont

ROOT = Path(__file__).resolve().parents[1]
CONFIG = {
    "eating": ("an-uong-ngoai", [(0, 7.38), (377, 442.33), (625, 662.84), (756, 816.85), (860, 893.87)]),
    "reservation": ("restaurant-reservation", [(0, 19.5), (38, 73.76), (131, 173.07), (282, 310.44)]),
}
# Semantic roles for the baked-in video design (ASS uses BGR color notation).
COLORS = {"ink": "39352F", "rose": "AD2456", "green": "157E58", "blue": "1979B6", "gold": "A66B08", "paper": "F8F9FB"}
ACCENTS = ["rose", "green", "blue", "gold"]
FONT_KR = "/usr/share/fonts/opentype/noto-cjk/NotoSansCJK-VF.otf.ttc"
FONT_VI = subprocess.check_output(["fc-match", "-f", "%{file}", "Noto Sans:style=Bold"], text=True).strip()


def color(role):
    value = COLORS[role]
    return "&H" + value[4:6] + value[2:4] + value[:2] + "&"


def timestamp(seconds):
    ticks = round(seconds * 100)
    return f"{ticks // 360000}:{ticks // 6000 % 60:02d}:{ticks // 100 % 60:02d}.{ticks % 100:02d}"


def wrap(words, font, width=822):
    rows = []
    row = []
    for word in words:
        if row and font.getlength(" ".join(row + [word])) > width:
            rows.append(row)
            row = []
        row.append(word)
    if row:
        rows.append(row)
    if len(rows) > 1 and len(rows[-1]) == 1 and len(rows[-2]) > 2:
        rows[-1].insert(0, rows[-2].pop())
    return rows


def safe(text):
    return text.replace("{", "(").replace("}", ")").replace("\\", "")


def prepare(name, source, destination):
    lesson_id, scenes = CONFIG[name]
    destination.mkdir(parents=True, exist_ok=True)
    text = (ROOT / "src/data/shadowing-lessons.ts").read_text()
    start = text.index(f'id: "{lesson_id}"')
    start = text.index("lines: [", start)
    end = text.index("\n    ],", start)
    lines = []
    for match in re.finditer(r"^\s*\{kr:.*\},?$", text[start:end], re.M):
        row = re.sub(r"([{,]\s*)(kr|vi|s|e|w):", r'\1"\2":', match.group().strip().rstrip(","))
        lines.append(json.loads(row))
    duration = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(source)]))
    concat = []
    for i, (begin, sample) in enumerate(scenes):
        frame = destination / f"{name}-scene-{i}.png"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(sample), "-i", str(source), "-frames:v", "1", str(frame)], check=True)
        image = Image.open(frame).convert("RGB")
        # Entire portrait is retained. One scale factor for both axes, no crop/stretch.
        image = image.resize((360, 640), Image.Resampling.LANCZOS)
        canvas = Image.new("RGB", (1280, 720), "#" + COLORS["paper"])
        canvas.paste(image, (0, 40))
        canvas.save(frame)
        finish = scenes[i + 1][0] if i + 1 < len(scenes) else duration
        concat.extend([f"file '{frame}'", f"duration {finish - begin:.6f}"])
    concat.append(f"file '{frame}'")
    (destination / f"{name}.concat").write_text("\n".join(concat))
    header = """[Script Info]
ScriptType: v4.00+
PlayResX: 1280
PlayResY: 720
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: KR,Noto Sans CJK KR,82,&H0039352F,&H0039352F,&H0039352F,&H00000000,-1,0,0,0,100,100,0,0,1,0,0,8,0,0,0,1
Style: VI,Noto Sans,58,&H0039352F,&H0039352F,&H0039352F,&H00000000,-1,0,0,0,100,100,0,0,1,0,0,8,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    events = []
    kr_font = ImageFont.truetype(FONT_KR, 82)
    for index, line in enumerate(lines):
        finish = min(lines[index + 1]["s"], line["e"] + 1.2) if index + 1 < len(lines) else duration
        rows = wrap([word[0] for word in line["w"]], kr_font)
        # Long Korean sentences use successive 3-row pages, not tiny type.
        chunks = [rows[i:i + 3] for i in range(0, len(rows), 3)]
        offset = 0
        for page_index, chunk in enumerate(chunks):
            count = sum(len(row) for row in chunk)
            words = line["w"][offset:offset + count]
            begin = line["s"] if page_index == 0 else words[0][1]
            stop = line["w"][offset + count][1] if offset + count < len(line["w"]) else finish
            parts = []
            cursor = begin
            wi = 0
            for row in chunk:
                row_parts = []
                for token in row:
                    word, a, b = words[wi]
                    next_start = words[wi + 1][1] if wi + 1 < len(words) else b
                    if a > cursor:
                        row_parts.append(f"{{\\k{round((a - cursor) * 100)}}}")
                    row_parts.append(f"{{\\1c{color(ACCENTS[(offset + wi) % 4])}\\2c{color('ink')}\\k{max(1, round((next_start - a) * 100))}}}{safe(token)}")
                    cursor = next_start
                    wi += 1
                parts.append(" ".join(row_parts))
            rendered = r"\N".join(parts)
            y = 60 + (3 - len(chunk)) * 48
            events.append(f"Dialogue: 0,{timestamp(begin)},{timestamp(stop)},KR,,0,0,0,,{{\\pos(820,{y})}}{rendered}")
            offset += count
        size = 68
        while True:
            vi_rows = wrap(line["vi"].split(), ImageFont.truetype(FONT_VI, size))
            if len(vi_rows) * size * 1.36 <= 292 or size <= 54:
                break
            size -= 2
        vi_parts = []
        counter = 0
        for row in vi_rows:
            colored = []
            for word in row:
                role = ACCENTS[(counter // 3) % 4] if counter % 3 == 1 else "ink"
                colored.append(f"{{\\1c{color(role)}}}{safe(word)}")
                counter += 1
            vi_parts.append(" ".join(colored))
        rendered = r"\N".join(vi_parts)
        y = 412 + max(0, (292 - len(vi_rows) * size * 1.36) / 2)
        events.append(f"Dialogue: 0,{timestamp(line['s'])},{timestamp(finish)},VI,,0,0,0,,{{\\pos(820,{round(y)})\\fs{size}}}{rendered}")
    (destination / f"{name}.ass").write_text(header + "\n".join(events))
    return duration


if __name__ == "__main__":
    name, source, output = sys.argv[1:]
    source, output = Path(source), Path(output)
    duration = prepare(name, source, output)
    print(f"Prepared {name}: {duration:.3f}s", flush=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-threads", "2", "-f", "concat", "-safe", "0", "-i", str(output / f"{name}.concat"), "-i", str(source), "-vf", f"fps=24,ass={output / f'{name}.ass'}", "-map", "0:v", "-map", "1:a", "-t", str(duration), "-c:v", "libx264", "-threads", "2", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", str(output / f"{name}-landscape.mp4")], check=True)