---
name: new-template
description: Read before adding a page template, an archive, a single view or any other route under views/ in this theme — the engine's routing procedure, the rules this theme adds to it, and the definition of done. Use when asked for a new page type, template or view.
---

# New template or view

## 1. Read, in this order

1. **The engine recipe:** `../Skeleton/.claude/commands/new-template.md` (path from
   this theme's root): which route folder WordPress picks, the controller and view
   pair, page templates, the render path, and the traps.
2. **The `design-tokens` skill**, before any CSS or markup for the page.
3. **This file's §2.** Where it differs from the recipe, this file wins.

## 2. This theme

- **Everything lives in this theme:** `views/{name}/` (`index.php`, `view.twig`,
  optional `index.js` / `index.css`), shared Twig in `ui/`.
- **A route that only this project needs stays here**; one every project needs is
  a gap in the engine: report it, do not patch the engine from here.

## 3. Done when

- [ ] The recipe's checklist is done
- [ ] Renders `'{folder}/view.twig'`; opens on the front end, logged out
- [ ] Browser closed after the check
