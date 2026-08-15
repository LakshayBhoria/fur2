# Meridian House

A premium global furniture brand site — static HTML/CSS/JS, no build step, ready to deploy on Vercel.

## Deploy to Vercel

**Option A — Vercel CLI**
```bash
npm i -g vercel
cd meridian-house
vercel --prod
```

**Option B — GitHub + Vercel dashboard**
1. Push this folder to a new GitHub repo.
2. Go to vercel.com → New Project → Import the repo.
3. Framework preset: "Other" (static site). No build command needed.
4. Deploy.

**Option C — Drag and drop**
Go to vercel.com/new, drag this folder onto the page.

## Structure
```
index.html    — all page content/sections
styles.css    — design system (tokens, layout, animation)
script.js     — nav, region toggle, atelier map interactivity, form, scroll reveal
vercel.json   — clean URLs config
```

## Customizing
- Colors, type, spacing are all CSS variables at the top of `styles.css` (`:root`).
- Product data (name/materials/price) lives directly in `index.html` inside `.piece` elements.
- Atelier map data (city + note) is set via `data-city` / `data-note` attributes on `.atelier-point` groups in `index.html`.
- Swap in real photography by replacing the inline SVG illustrations with `<img>` tags inside `.piece__art`, `.hero__art`, and `.craft__art`.
