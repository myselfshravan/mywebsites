# My Websites

**Every website I've built and shipped, behind one tap — a neumorphic launchpad with a CI bot that proves every link is still alive.**

Live at **[myselfshravan.github.io/mywebsites](https://myselfshravan.github.io/mywebsites/)**

![My Websites launchpad](docs/screenshot.png)

## What it does

One page, one card, one button per project: my portfolio, the NoteRep study-material platform (plus its community forum and AI chat bot), Secure Choice, Keygainer, the Idea Repository and client builds like Shanthaveri Gopala Gowda. Click and you're on the live site.

## Why it's cool

- **Zero build, zero framework.** Plain HTML + CSS + a few lines of JS. Loads instantly, deploys anywhere, nothing to rot.
- **Soft-UI design.** Neumorphic card and pill buttons with layered light/dark shadows, a Montserrat heading and an entrance animation via animate.css.
- **Self-checking.** A weekly GitHub Actions job hits every link on the page and fails the moment a project goes offline, so the launchpad never sends anyone to a dead domain.

## How it works

```mermaid
flowchart LR
    A[index.html<br/>project buttons] --> B[Nstyle.css<br/>neumorphic theme]
    A --> C[Nscript.js<br/>optional dark mode]
    A --> D[GitHub Pages]
    E[GitHub Actions<br/>push · PR · weekly] --> F[htmlhint]
    E --> G[node --check]
    E --> H[scripts/check-links.mjs<br/>fetch every href]
```

## Quickstart

```bash
git clone https://github.com/myselfshravan/mywebsites.git
cd mywebsites
open index.html            # or: python3 -m http.server 8000

# the same checks CI runs (Node 20+)
npx --yes htmlhint@1 index.html
node --check Nscript.js
node scripts/check-links.mjs
```

Add a site by copying one `<div class="btnh">…</div>` block in `index.html`. The link checker picks it up automatically.

## Tech stack

HTML5 · CSS3 (custom properties, neumorphism) · vanilla JS · animate.css · Google Fonts · GitHub Pages · GitHub Actions · Node 20 `fetch` link checker · htmlhint
