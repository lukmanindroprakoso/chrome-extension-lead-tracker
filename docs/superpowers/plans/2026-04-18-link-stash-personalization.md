# Link Stash Personalization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebrand the Lead Tracker Chrome extension as "Link Stash" with a warm amber/cream theme and a custom box icon at three sizes.

**Architecture:** Pure HTML + CSS redesign with one minor JS template change (wrap URL in `<span>` for ellipsis). Icons generated as PNG files via a one-off Node.js script using `sharp` (SVG → PNG, pre-built binaries, no native compilation). No runtime dependencies added to the extension itself.

**Tech Stack:** HTML, CSS, vanilla JS, Node.js + `sharp` (icon generation only)

---

### Task 1: Generate custom icons

**Files:**
- Create: `generate-icon.js` (build script, not part of extension)
- Create: `icon16.png`, `icon48.png`, `icon128.png`
- Create: `.gitignore` (exclude node_modules)

- [ ] **Step 1: Initialize npm and install sharp**

Run from the project root:
```bash
npm init -y
npm install sharp
```

Expected: `node_modules/` created, `package.json` and `package-lock.json` written.

- [ ] **Step 2: Create .gitignore**

Create `.gitignore` in the project root:
```
node_modules/
```

- [ ] **Step 3: Create generate-icon.js**

Create `generate-icon.js` in the project root:
```js
const sharp = require('sharp');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f0c080"/>
      <stop offset="100%" stop-color="#c07040"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="128" height="128" rx="23" fill="url(#bg)"/>
  <rect x="13" y="51" width="102" height="67" rx="6" fill="rgba(255,255,255,0.95)"/>
  <rect x="6" y="34" width="116" height="22" rx="5" fill="rgba(255,255,255,0.85)"/>
  <rect x="54" y="34" width="20" height="22" rx="3" fill="rgba(232,160,80,0.9)"/>
  <line x1="13" y1="73" x2="115" y2="73" stroke="#f0c080" stroke-width="2"/>
</svg>`;

async function run() {
  const buf = Buffer.from(svg);
  for (const size of [16, 48, 128]) {
    await sharp(buf).resize(size, size).png().toFile(`icon${size}.png`);
    console.log(`Generated icon${size}.png`);
  }
}

run().catch(err => { console.error(err); process.exit(1); });
```

- [ ] **Step 4: Run the script**

```bash
node generate-icon.js
```

Expected output:
```
Generated icon16.png
Generated icon48.png
Generated icon128.png
```

Verify three PNG files exist in the project root.

- [ ] **Step 5: Commit icons and build script**

```bash
git add icon16.png icon48.png icon128.png generate-icon.js .gitignore package.json package-lock.json
git commit -m "feat: add custom amber box icon at 16/48/128px"
```

---

### Task 2: Update manifest.json

**Files:**
- Modify: `manifest.json`

- [ ] **Step 1: Replace manifest.json content**

Replace the entire file with:
```json
{
    "manifest_version": 3,
    "version": "1.0",
    "name": "Link Stash",
    "action": {
        "default_popup": "index.html",
        "default_icon": {
            "16": "icon16.png",
            "48": "icon48.png",
            "128": "icon128.png"
        }
    },
    "icons": {
        "16": "icon16.png",
        "48": "icon48.png",
        "128": "icon128.png"
    },
    "permissions": [
        "tabs"
    ]
}
```

- [ ] **Step 2: Commit**

```bash
git add manifest.json
git commit -m "feat: rename extension to Link Stash, register icons"
```

---

### Task 3: Rewrite index.html

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Replace index.html content**

Replace the entire file with:
```html
<html>
    <head>
        <link rel="stylesheet" href="index.css">
    </head>
    <body>
        <header>
            <span class="header-icon">📦</span>
            <div class="header-text">
                <h1>Link Stash</h1>
                <p class="tagline">your personal link keeper</p>
            </div>
        </header>
        <main>
            <input type="text" id="input-el" placeholder="paste or type a URL...">
            <div class="button-row">
                <button id="input-btn">Save Link</button>
                <button id="tab-btn">Save Tab</button>
            </div>
            <ul id="ul-el"></ul>
        </main>
        <footer>
            <span id="delete-btn">⌫ clear all</span>
        </footer>
        <script src="index.js"></script>
    </body>
</html>
```

- [ ] **Step 2: Commit**

```bash
git add index.html
git commit -m "feat: restructure markup for warm redesign"
```

---

### Task 4: Rewrite index.css

**Files:**
- Modify: `index.css`

- [ ] **Step 1: Replace index.css content**

Replace the entire file with:
```css
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    background: #fdf6ec;
    font-family: system-ui, sans-serif;
    min-width: 320px;
    padding: 16px;
}

/* ── Header ─────────────────────────────── */

header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding-bottom: 12px;
    border-bottom: 1px solid #f0e0c8;
    margin-bottom: 14px;
}

.header-icon {
    font-size: 24px;
    line-height: 1;
}

.header-text h1 {
    font-family: Georgia, serif;
    font-size: 15px;
    font-weight: 700;
    color: #7c4f2a;
    line-height: 1.2;
}

.tagline {
    font-family: Georgia, serif;
    font-size: 10px;
    font-style: italic;
    color: #c09060;
}

/* ── Input ───────────────────────────────── */

input {
    width: 100%;
    padding: 9px 12px;
    background: white;
    border: 1.5px solid #f0c080;
    border-radius: 8px;
    font-size: 12px;
    color: #7c4f2a;
    margin-bottom: 8px;
    font-family: system-ui, sans-serif;
}

input::placeholder {
    color: #b07030;
    opacity: 1;
}

/* ── Buttons ─────────────────────────────── */

.button-row {
    display: flex;
    gap: 6px;
    margin-bottom: 14px;
}

button {
    flex: 1;
    padding: 8px 0;
    border: none;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    font-family: system-ui, sans-serif;
    cursor: pointer;
    color: white;
}

#input-btn {
    background: #e8a050;
}

#tab-btn {
    background: #c07040;
}

/* ── Link list ───────────────────────────── */

ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

li a {
    display: flex;
    align-items: center;
    gap: 8px;
    background: white;
    border: 1px solid #f0e0c8;
    border-radius: 8px;
    padding: 8px 10px;
    text-decoration: none;
    color: #b07030;
    font-size: 11px;
    min-width: 0;
}

li a::before {
    content: "🔗";
    font-size: 12px;
    flex-shrink: 0;
}

li a span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

/* ── Footer ──────────────────────────────── */

footer {
    margin-top: 12px;
    text-align: right;
}

#delete-btn {
    font-family: Georgia, serif;
    font-size: 10px;
    font-style: italic;
    color: #c09060;
    cursor: pointer;
    user-select: none;
}
```

- [ ] **Step 2: Commit**

```bash
git add index.css
git commit -m "feat: apply warm amber/cream theme to Link Stash"
```

---

### Task 5: Update render() in index.js

The `::before` pseudo-element on `li a` adds the 🔗 icon. For `text-overflow: ellipsis` to work on the URL text, it must be in a `<span>` inside the `<a>`. This is the only change to `index.js`.

**Files:**
- Modify: `index.js`

- [ ] **Step 1: Update the render function**

In `index.js`, replace the `render` function (lines 22–34):

Old:
```js
function render(leads) {
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        listItems += `
            <li>
                <a target='_blank' href='${leads[i]}'>
                    ${leads[i]}
                </a>
            </li>
        `
    }
    ulEl.innerHTML = listItems
}
```

New:
```js
function render(leads) {
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        listItems += `
            <li>
                <a target='_blank' href='${leads[i]}'>
                    <span>${leads[i]}</span>
                </a>
            </li>
        `
    }
    ulEl.innerHTML = listItems
}
```

- [ ] **Step 2: Commit**

```bash
git add index.js
git commit -m "feat: wrap URL in span for ellipsis truncation"
```

---

### Task 6: Verify in Chrome

- [ ] **Step 1: Load the extension in Chrome**

1. Open Chrome and navigate to `chrome://extensions`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked**
4. Select the project root folder (`chrome-extension-lead-tracker`)

- [ ] **Step 2: Check the toolbar icon**

The Chrome toolbar should show the amber box icon (📦-style). If it shows the old icon, click the refresh button on the extension card in `chrome://extensions`.

- [ ] **Step 3: Open the popup and verify each section**

Click the extension icon in the toolbar. Verify:

| What to check | Expected |
|---|---|
| Background color | Cream (#fdf6ec) |
| Header | 📦 emoji + "Link Stash" in serif + italic tagline |
| Input field | Rounded, warm amber border, warm placeholder text |
| Buttons | Two pill-shaped amber buttons side by side |
| Type a URL and click Save Link | URL appears as a white card with 🔗 prefix |
| Click Save Tab | Current tab URL saved as a card |
| Long URL | Text truncates with `...` at the card edge |
| Double-click "⌫ clear all" | All links cleared |
| Extension name in chrome://extensions | "Link Stash" |

- [ ] **Step 4: Final commit if any last tweaks were needed**

```bash
git add -A
git commit -m "chore: finalize Link Stash personalization"
```
