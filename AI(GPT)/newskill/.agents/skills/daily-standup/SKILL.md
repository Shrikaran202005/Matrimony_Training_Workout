---
name: daily-standup
description: Turn rough daily standup notes into a consistently formatted Word document with Yesterday, Today, and Blockers sections.
disable-model-invocation: true
argument-hint: "[notes file path | rough notes text]"
---

# Daily standup document

Use this skill when the user explicitly runs `/daily-standup`. Read the notes from `standup-notes.txt` in the current folder by default. The user may instead provide a file path or paste notes as the command arguments. If both a path and pasted notes are supplied, use the explicitly requested source; ask only if the intended source is unclear.

If the notes contain multiple dated standups, use only the section for today's date. Do not combine other dates. If there is no section for today, ask the user which notes to use rather than silently selecting a different date.

Extract the person's name and the Yesterday, Today, and Blockers content. Preserve the notes' meaning and keep every ticket ID exactly as written. Do not infer, embellish, or invent details. Empty or unclear required information is missing. Ask the user for the name and/or any missing section content before creating the document. For blockers, an explicit `None` or equivalent supplied by the user is valid; do not assume there are none.

Once all four values are available, create the document with the bundled helper (it requires `python-docx` in the Python environment):

```text
python "${CLAUDE_SKILL_DIR}/scripts/create_standup.py" --name "..." --yesterday "..." --today "..." --blockers "..."
```

Pass each section as one argument, retaining all ticket IDs exactly. The helper writes `standup-YYYY-MM-DD.docx` in the current folder; tell the user the resulting path. Do not create a document while required information is still missing.
