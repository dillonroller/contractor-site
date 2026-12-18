# [Company Name] website

Plain HTML/CSS/JS. No build step. Open `index.html` in a browser to preview.

## Swapping in real content
- Every placeholder in `index.html` is in [square brackets] or next to an `<!-- EDIT -->` comment. Search for `[` and `EDIT`.
- Phone/WhatsApp: Steve's number is used in 5 places (search `12428283636` and `828-3636`). Email: search `northstarbahamas@gmail.com`.
- Map: Google Maps → search the address → Share → Embed a map → copy the `src` URL into the `<iframe>`.
- Stats, testimonials and social links marked `data-auto-hide` stay hidden while they still contain `[` or link to `#`. Fill them in and they appear on their own.
- Accent colour: change `--accent` / `--accent-dark` at the top of `css/style.css`.
- After going live, replace `https://www.example.com` in the `<head>` with the real domain (needed for link previews).

## Swapping in real photos
Keep the same file names and just overwrite the files.
| File | Size | Notes |
|---|---|---|
| images/hero-800.jpg, hero-1400.jpg, hero-2000.jpg | 800 / 1400 / 2000 px wide | same photo at 3 widths |
| images/projects/project-N-600.jpg | 600×450 | gallery thumbnail (4:3) |
| images/projects/project-N-1600.jpg | 1600 px wide | shown when clicked |
| images/og-image.jpg | 1200×630 | preview image when the link is texted |

Compress before uploading: drag photos into https://squoosh.app, choose MozJPEG quality ~70, and resize to the width above. Aim for under 200 KB each (hero-2000 under 300 KB).

## Deploy free on Netlify (easiest)
1. Go to https://app.netlify.com/drop and sign up/in.
2. Drag this whole folder onto the page. It's live in seconds at `something.netlify.app`.
3. To update later: Site → Deploys → drag the folder again.

## Or GitHub Pages
1. Create a new public repo on GitHub and upload the contents of this folder (Add file → Upload files).
2. Repo → Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)` → Save.
3. Live in ~1 minute at `username.github.io/repo-name`.

## Custom domain
**Netlify:** Site configuration → Domain management → Add a domain → enter `yourcompany.com`. At your domain registrar either
switch nameservers to the Netlify ones shown (simplest), or add:
- `A` record, host `@` → `75.2.60.5`
- `CNAME` record, host `www` → `your-site.netlify.app`

**GitHub Pages:** Settings → Pages → Custom domain → enter `www.yourcompany.com` → Save, then at the registrar add:
- `CNAME` record, host `www` → `username.github.io`
- `A` records, host `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
Then tick "Enforce HTTPS" once it appears.

DNS can take from a few minutes up to 24 hours. HTTPS is free and automatic on both.

## Photo credits
- Hero / link-preview image: AI-generated (Google Gemini, Dec 2026) mood image of a Bahamas beach at dusk. It is illustrative only, not a North Star build; real project photos are in the gallery. Previous hero (no longer used): "Sea oats blowing in the wind on a sandy beach" by Jennifer Hardman, https://unsplash.com/photos/g1-nbV4vVY0, Unsplash License.
- All other photos are the client's own.
