# Link Stash — Personalization Design

**Date:** 2026-04-18
**Scope:** Visual/branding redesign only — no JavaScript changes

---

## Overview

Transform the Scrimba "Lead Tracker" Chrome extension into a personalized tool called **Link Stash** with a warm, cozy aesthetic. The goal is to make it feel distinctly personal without adding new functionality.

---

## Design Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Visual style | Warm & Personal | Cream/amber palette, notebook-like feel |
| Extension name | Link Stash | Personal and descriptive |
| Personal identifier | None beyond the name | Clean and simple |
| Scope | HTML + CSS only | No JavaScript changes |

---

## Color Palette

| Role | Value | Usage |
|---|---|---|
| Background | `#fdf6ec` | Page/popup background |
| Primary amber | `#e8a050` | Save Link button, active states |
| Deep amber | `#c07040` | Save Tab button |
| Text (dark) | `#7c4f2a` | Title, input text |
| Text (mid) | `#b07030` | Link text, placeholder |
| Text (light) | `#c09060` | Tagline, footer link |
| Border/accent | `#f0c080` | Input border |
| Card border | `#f0e0c8` | Link card borders, section dividers |
| Card background | `#ffffff` | Individual link cards |

---

## Typography

- **Title ("Link Stash"):** Georgia, serif, 15px, weight 700, color `#7c4f2a`
- **Tagline:** Georgia, serif, 10px, italic, color `#c09060`
- **Input / Buttons / Links:** `system-ui, sans-serif`
- **Footer link:** Georgia, serif, 10px, italic

---

## Layout & Components

### Header
- 📦 emoji (24px) + title + tagline stacked to its right
- Separated from the rest by a bottom border (`#f0e0c8`)

### Input Field
- Full width, `border-radius: 8px`
- Border: `1.5px solid #f0c080`
- Background: white
- Placeholder: `"paste or type a URL..."`

### Buttons
- Pill-shaped (`border-radius: 20px`), no border, side by side with `flex: 1`
- **Save Link:** background `#e8a050`, white text
- **Save Tab:** background `#c07040`, white text

### Link List
- Each saved URL rendered as a white card (`border-radius: 8px`, border `#f0e0c8`)
- Row layout: 🔗 emoji + URL text
- URL text truncates with `text-overflow: ellipsis` on overflow
- Link color: `#b07030`

### Clear All
- Removed as a standalone button
- Replaced with a subtle italic text link "⌫ clear all" aligned bottom-right
- Double-click behavior preserved

---

## Icon

A custom PNG icon generated at 16×16, 48×48, and 128×128px.

**Design:** Amber gradient background (`#f0c080` → `#c07040`), white box with lid + ribbon detail (ribbon fill `#e8a050`), 🔗 symbol on the box face. Rounded corners scaled per size.

Generated via a Node.js script using the `canvas` package, producing three PNG files. Manifest updated to reference all three sizes.

---

## Files Changed

| File | Change |
|---|---|
| `manifest.json` | `"name"` → `"Link Stash"`, `"icons"` + `"default_icon"` updated to reference all three sizes |
| `index.html` | New semantic structure — header, input, buttons, list |
| `index.css` | Full rewrite to warm palette, new component styles |
| `icon16.png` | New — generated toolbar icon |
| `icon48.png` | New — generated extensions-page icon |
| `icon128.png` | New — generated install/store icon |

| `index.js` | `render()` only: wrap URL text in `<span>` (required for `text-overflow: ellipsis` inside flex card layout) |

---

## Out of Scope

- Per-item delete buttons (deferred — would require JS changes)
- Link count badge
- Any new functionality
