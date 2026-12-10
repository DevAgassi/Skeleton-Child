---
name: new-block
description: Read before creating a new block (ACF or native) in this theme, or before turning a design section into one — the engine's procedure, the rules this theme adds to it, and the definition of done. Use when asked to add, build or scaffold a block.
---

# New block

## 1. Read, in this order

1. **The engine recipe:** `../Skeleton/.claude/commands/new-block.md` (path from
   this theme's root). It holds the questions to settle, where each file goes, the
   steps with links to the engine docs (`../Skeleton/docs/`) and the traps.
2. **The `design-tokens` skill**, before any CSS: search for an existing block or
   value before making a new one.
3. **This file's §2.** Where it differs from the recipe, this file wins.

## 2. This theme

- **Everything lives in this theme:** `blocks/{blockName}/`, this theme's
  `acf-json/`, this theme's build (`npm run build`, or restart `npm run dev`).
- **Vertical spacing between sections is not settled yet.** The blocks this theme
  ships still put `py-8 md:py-12` on their root, which breaks the engine's
  fluid-only spacing rule. A project settles it once (for example a `section` class
  over a fluid `--section-space` token), moves the existing blocks to it and writes
  the convention here. Until then, ask.
- **Every ACF field carries *Instructions*:** what it is for, where it is shown and
  what else reads it. They are also the field's description in the block's AI tool.
- **Docs:** a new block that sets a token or a pattern gets its entry in
  `docs/design/tokens.md` (see `docs/README.md` for which layer a fact belongs to).

## 3. Done when

- [ ] The recipe's checklist is done
- [ ] Spacing follows this theme's convention (or the user decided it)
- [ ] Instructions on every ACF field
- [ ] Checked in the browser on the front end and in the editor, then the browser closed
