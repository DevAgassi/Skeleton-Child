# Design tokens

> Project layer. How they reach CSS: `../../Skeleton/docs/architecture/design-tokens.md`.
> Rules for using them: `.claude/skills/design-tokens/SKILL.md`.

Defined in `theme.json`, renamed in `resources/css/plumbing.css`, used as
`var(--token)` in CSS or as the matching utility class in Twig.

**Fill this in at project start, from the design file, before the first block.**
Empty rows below are the ones that need a value; a token added after ten blocks
is a token that ten blocks are not using.

## Colour

| Token | Value | Use |
|---|---|---|
| `--color-primary` | | brand |
| `--color-secondary` | | accents |
| `--color-background` | | the page |
| `--color-surface` | | panels, cards |
| `--color-text` | | body copy |
| `--color-text-secondary` | | muted copy |
| `--color-border` | | panel border |
| `--color-primary-content` | | text on primary fill |

Derived, already mapped in `plumbing.css`, no value of their own:
`--color-primary-dark`, `--color-text-muted`, `--color-border-subtle`,
`--color-border-strong`, `--color-btn-ghost-hover`.

## Type

| Token | Utility | Clamp |
|---|---|---|
| `--text-h1` | `text-h1` | → |
| `--text-h2` | `text-h2` | → |
| `--text-h3` | `text-h3` | → |
| `--text-h4` | `text-h4` | → |
| `--text-h5` | `text-h5` | → |
| `--text-h6` | `text-h6` | → |
| — | `text-large` / `text-normal` / `text-small` | |

Each clamp is the mobile and desktop frame value, so no font size ever needs a
breakpoint. Line height: `var(--text-h2--line-height)`. Family: `--font-primary`.

## Spacing

| Token | Value | Utilities |
|---|---|---|
| `--spacing-fluid-xs` | | `p-fluid-xs`, `gap-fluid-xs`, `mt-fluid-xs`, … |
| `--spacing-fluid-sm` | | |
| `--spacing-fluid-md` | | |
| `--spacing-fluid-lg` | | |
| `--spacing-fluid-xl` | | |
| `--spacing-fluid-2xl` | | |

Set these in `theme.json` → `settings.spacing.spacingSizes` as `clamp()`s taken
off both frames. Left unset, the engine's static defaults apply and every block
ends up writing its own `clamp()` for gaps.

### Section rhythm

One value, `--section-space` (in `resources/css/app.css`, default
`var(--spacing-fluid-lg)`). The class `.section`
(`resources/css/components/section.css`) applies it as `padding-block`, and every
section block puts `section` in its `defaultWrapperClasses()`, e.g.
`'class' => 'tabs-block section'`. Padding, not margin: a section with a
background has to cover its own spacing.

Set `--section-space` once from the design (mobile and desktop frames). A block
whose spacing differs overrides `padding-block` in its own `index.css` with a
fluid token, as the compact `accordion` and `textWithImage` blocks do
(`var(--spacing-fluid-md)`). Never change the token to fix one block, and never
put `py-*` or `md:py-*` utilities on a section root: breakpoint padding steps
instead of scaling.

## Layout

**One column: WordPress' constrained layout.** Every page's content and every
template's page is an `.is-layout-constrained` wrapper; each child takes the
content size (`theme.json` `contentSize`) less a gutter each side, `.alignwide`
the wide size (`wideSize`), `.alignfull` the full width
(`resources/css/wp-blocks.css`). Core blocks, theme blocks and a template's own
parts line up on one edge.

**A block is the column.** Its `view.twig` carries no width wrapper — no
`.container`, no `max-w-* mx-auto px-*`, no horizontal padding on the root. A
background that spans the page is `protected bool $fullBleed = true;` on the
block class, with `{{ block.content_align }}` on the content wrapper. Engine
side: `../../Skeleton/docs/guides/styling.md#one-column-wordpress-own`.

| Token / utility | Value | Use |
|---|---|---|
| `--container-px` | | page gutter |
| `container-content` / `container` | | the engine's chrome outside the column only |
| `--header-gutter` / `--footer-gutter` | | chrome only |
| `--nav-h` | | header height |

## Shape and depth

| Token | Value |
|---|---|
| `--radius-field` | |
| `--radius-base` / `--radius-box` | |
| `--shadow-sm` / `--shadow` / `--shadow-md` / `--shadow-lg` | |

## Not tokens yet

Every design has one repeating surface — the card or panel most sections sit on.
Name it here the first time it appears, and have blocks reference the tokens:

```css
border: 1px solid var(--color-border);
background: var(--surface-panel);
box-shadow: var(--shadow-glow);
```

Pasted literally instead, it reaches a dozen stylesheets before anyone notices,
and changing the design later means editing every one of them.
