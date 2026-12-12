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
- **Spacing:** the root carries the `section` class from `defaultWrapperClasses()`
  (`padding-block: var(--section-space)`, a fluid token); a block that needs other
  spacing overrides `padding-block` in its own `index.css` with a fluid token.
  Never `py-*` / `md:py-*` on the root. `docs/design/tokens.md` "Section rhythm".
- **Every ACF field carries *Instructions*:** what it is for, where it is shown and
  what else reads it. They are also the field's description in the block's AI tool.
- **Front-end script:** anything in `index.js` beyond `import './index.css'` is an
  Interactivity API store (the engine's `use-interactivity` recipe and its guide's
  "State, actions and effects"), element-level code included: a `data-wp-run`
  callback with a hook, never a `DOMContentLoaded` listener. Motion is CSS on a
  state class, immediate under `prefers-reduced-motion`.
- **Docs:** a new block that sets a token or a pattern gets its entry in
  `docs/design/tokens.md` (see `docs/README.md` for which layer a fact belongs to).

## 3. Done when

- [ ] The recipe's checklist is done
- [ ] `section` spacing, fluid tokens only
- [ ] Instructions on every ACF field
- [ ] Script is a store; interaction checked for layout shift, reduced motion and keyboard
- [ ] Checked in the browser on the front end and in the editor, then the browser closed
