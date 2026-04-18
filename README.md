# Link Stash — Chrome Extension

A personal Chrome extension for saving and organizing links. Built as part of the [Scrimba JavaScript course](https://scrimba.com/courses), then personalized with a warm amber/cream visual theme.

## What It Does

- **Save any URL** by typing or pasting it into the input field
- **Save the current tab** with one click — no copy-pasting needed
- **Links persist** across browser sessions using localStorage
- **Double-click "⌫ clear all"** to wipe the list when you're done

## Loading the Extension in Chrome

1. Open Chrome and go to `chrome://extensions`
2. Enable **Developer mode** (toggle in the top-right corner)
3. Click **Load unpacked**
4. Select this project folder
5. The 📦 Link Stash icon will appear in your Chrome toolbar

## Project Structure

```
├── manifest.json       # Chrome extension config (name, icons, permissions)
├── index.html          # Extension popup markup
├── index.css           # Warm amber/cream theme styles
├── index.js            # Save, render, and delete logic
├── icon16.png          # Toolbar icon
├── icon32.png          # Extension management icon
├── icon48.png          # Extensions page icon
├── icon128.png         # Install/store icon
├── generate-icon.js    # Build script — generates PNG icons from SVG via sharp
└── package.json        # Dev dependency (sharp) for icon generation
```

## Regenerating Icons

The icons are generated from an inline SVG using [sharp](https://sharp.pixelplumbing.com/):

```bash
npm install
node generate-icon.js
```

## How I Used AI (Claude Code)

This project started as a plain Scrimba exercise. I used [Claude Code](https://claude.ai/code) to personalize it into something that felt like mine.

### What the AI helped with

**Design brainstorming** — I described wanting to personalize the extension, and Claude walked me through choices one at a time: visual style (I picked *Warm & Personal*), extension name (*Link Stash*), and icon concept (📦 box/stash). It showed live mockups in a browser companion so I could see options before deciding.

**Implementation planning** — Once the design was locked in, Claude produced a detailed step-by-step implementation plan covering every file change, exact CSS values, and the reasoning behind each decision (e.g. why a `<span>` wrapper is needed inside `<a>` for ellipsis truncation to work in a flex layout).

**Code execution with review** — Claude dispatched subagents to implement each task (icons, manifest, HTML, CSS, JS), then ran spec-compliance and code-quality reviews automatically after each task before moving to the next.

### What I made the decisions on

- The overall direction: visual-only, no new features
- The aesthetic: warm and personal, not dark/minimal or bold/modern
- The name: "Link Stash"
- The icon: box/stash metaphor

### What I learned from the process

- How Chrome Extension Manifest V3 icon registration works (size dictionary vs. single file)
- Why `min-width: 0` on flex children is required for `text-overflow: ellipsis` to work
- That `localStorage` doesn't need the `"storage"` Chrome permission (only `chrome.storage` API does)
- The XSS risk in using `innerHTML` with unsanitized user input

---

Originally built following the [Scrimba JavaScript course](https://scrimba.com/courses).
