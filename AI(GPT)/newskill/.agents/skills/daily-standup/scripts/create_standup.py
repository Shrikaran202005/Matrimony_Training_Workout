#!/usr/bin/env python3
"""Create a consistently formatted daily standup Word document."""

from __future__ import annotations

import argparse
from datetime import date
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Inches, Pt, RGBColor


def nonempty(value: str) -> str:
    value = value.strip()
    if not value:
        raise argparse.ArgumentTypeError("must not be empty")
    return value


def add_section(document: Document, heading: str, content: str) -> None:
    document.add_heading(heading, level=1)
    # Keep supplied line breaks and bullet-like content readable without
    # rewriting or interpreting the user's wording.
    for line in content.splitlines():
        line = line.strip()
        if not line:
            continue
        if line.startswith(("- ", "* ", "• ")):
            paragraph = document.add_paragraph(style="List Bullet")
            paragraph.add_run(line[2:].strip())
        else:
            document.add_paragraph(line)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--name", required=True, type=nonempty)
    parser.add_argument("--yesterday", required=True, type=nonempty)
    parser.add_argument("--today", required=True, type=nonempty)
    parser.add_argument("--blockers", required=True, type=nonempty)
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()

    today = date.today()
    output = args.output or Path.cwd() / f"standup-{today.isoformat()}.docx"
    output.parent.mkdir(parents=True, exist_ok=True)

    document = Document()
    section = document.sections[0]
    section.top_margin = Inches(0.7)
    section.bottom_margin = Inches(0.7)
    section.left_margin = Inches(0.85)
    section.right_margin = Inches(0.85)

    normal = document.styles["Normal"]
    normal.font.name = "Aptos"
    normal.font.size = Pt(11)
    normal.paragraph_format.space_after = Pt(5)

    title = document.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title_run = title.add_run("Daily Standup")
    title_run.bold = True
    title_run.font.size = Pt(18)
    title_run.font.color.rgb = RGBColor(31, 78, 121)

    meta = document.add_paragraph()
    meta.alignment = WD_ALIGN_PARAGRAPH.CENTER
    name_run = meta.add_run(args.name)
    name_run.bold = True
    meta.add_run(f"  |  {today.strftime('%B %d, %Y')}")

    add_section(document, "Yesterday", args.yesterday)
    add_section(document, "Today", args.today)
    add_section(document, "Blockers", args.blockers)

    document.save(output)
    print(output.resolve())
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
