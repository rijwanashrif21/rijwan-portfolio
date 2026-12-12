# Rijwan Ashrif · Portfolio

Static site, no build step. Open with any local server (`python -m http.server`) or deploy the folder as-is.

## Change your details
Everything personal is in the `CONTENT` object at the top of `script.js`:
- `work`: add your projects (put images in `assets/work/`, set `image` and `link`)
- `clients`: put logos in `assets/clients/` and set `logo`
- `testimonials`: replace the placeholders with real client quotes
- email, WhatsApp, socials, tools, bio, tagline

Photos: `assets/me-side.webp` (ID card), `assets/me-front.webp` (About), `assets/me-mask.webp` (Spider-Man reveal; same size and framing as me-front).

## Go live on Vercel (free)
1. Make a free account at vercel.com
2. In this folder: `npx vercel login`, then `npx vercel deploy --prod`
   (Windows PowerShell: use `npx.cmd` if `npx` is blocked)

## Credits
"let's collab" 3D goo button: Venom Button by exteestudio (MIT), see `collab/LICENSE`.
Effects adapted from github.com/zzfahh/portfolio-effects. Original design: Jaman Mahi.
