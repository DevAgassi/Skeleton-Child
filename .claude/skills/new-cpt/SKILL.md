---
name: new-cpt
description: Read before adding a custom post type or a taxonomy to this theme — the engine's procedure (registration, model, views, fields, abilities), the rules this theme adds to it, and the definition of done. Use when asked to add a post type, a taxonomy, or a model for one.
---

# New post type or taxonomy

## 1. Read, in this order

1. **The engine recipe:** `../Skeleton/.claude/commands/new-cpt.md` (path from this
   theme's root): keys and names, registration, the model and its `POST_TYPE`,
   single and archive views, fields, abilities, and the traps.
2. **For its views:** `../Skeleton/.claude/commands/new-template.md`.
3. **This file's §2.** Where it differs from the recipe, this file wins.

## 2. This theme

- **Everything lives in this theme:** `functions/wp/cpt/`, `models/`, `views/`,
  `acf-json/`.
- **Keys and URL slugs are the project's decision.** When the site replaces an
  existing one, keep its indexed URLs: copy the old type's and taxonomy's rewrite
  slugs instead of inventing new ones.
- **Fields:** one group per type in `acf-json/`, grouped in tabs by context (not one
  long sheet), every field with *Instructions*: what it is for, where it is shown,
  what else reads it.
- **Docs:** a project that keeps a content-model page (`docs/`) gets the type's
  section there, in the same change.

## 3. Done when

- [ ] The recipe's checklist is done
- [ ] Keys and slugs agreed with the user (or copied from the site being replaced)
- [ ] Field group in tabs, Instructions on every field
- [ ] Rewrite rules flushed; the single (and archive, if any) URL opens
