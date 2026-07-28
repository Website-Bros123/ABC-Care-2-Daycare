# ABC Care 2 — Website

A Next.js 14 (App Router) + Tailwind CSS site for ABC Care 2, a licensed
family child care program serving Bothell & Mill Creek, WA.

Pages included: Home, About, Services, Curriculum, Gallery, Safety,
Location, Subsidized Child Care, Reviews, FAQ, Contact (with a "Schedule a
Tour" form).

No street address is displayed anywhere on the site, per request.

## 1. Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## 2. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: ABC Care 2 website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

(Create the empty repo on GitHub first, or use `gh repo create` if you have
the GitHub CLI installed.)

## 3. Deploy on Vercel

**Option A — Vercel dashboard (easiest)**
1. Go to https://vercel.com/new
2. Import the GitHub repo you just pushed
3. Framework preset: Next.js (auto-detected) — no extra config needed
4. Click **Deploy**

**Option B — Vercel CLI**
```bash
npm i -g vercel
vercel        # first deploy, follow the prompts
vercel --prod # promote to production
```

## Next steps / things to wire up before launch

- **Contact form**: `components/ContactForm.js` currently shows a success
  message on submit but doesn't send data anywhere. Wire it to an email
  service (e.g. Resend, SendGrid), a Next.js API route, or a form backend
  (e.g. Formspree) to actually receive tour requests.
- **Gallery photos**: `app/gallery/page.js` uses illustrated SVG placeholders
  (room, water play, learning wall) since no real photos were provided. Drop
  real photos into `/public` and swap them in.
- **Facebook / Instagram links**: currently placeholder `#` links in
  `components/Footer.js` and `app/contact/page.js` — update with the real
  profile URLs.
- **Google Maps embed**: `app/location/page.js` embeds a general Mill Creek,
  WA map (no address). Adjust the query in the iframe `src` if you want a
  different general area shown.

## Content notes

Two small conflicts were found between the original intake form and the
Winnie listing (marked "Updated Jul 2026"), and the Winnie version was used:

- **Hours**: Winnie lists 7:30 AM–5:30 PM (form said 6:00 AM–5:30 PM)
- **Curriculum**: Winnie lists "Creative Curriculum" as the teaching
  framework, with Brightwheel used as the parent-communication app (the form
  had listed "Experience Curriculum by Brightwheel," but Brightwheel is a
  communication app, not a curriculum)

Flag either of these if you'd like the original form wording restored.
