# Deployment Guide — Step by Step

Total time: about 30 minutes. You'll go from this zip file to a live site on your own URL.

---

## Step 0 — What you need

- A computer with **Node.js 20 or newer** (check with `node --version`; download from https://nodejs.org if needed — choose the LTS version)
- A **GitHub account** (free) — https://github.com
- A **Vercel account** (free Hobby plan is plenty) — https://vercel.com

---

## Step 1 — Run it locally first (5 min)

1. Unzip `aashritha-portfolio.zip` somewhere convenient, e.g. `~/projects/aashritha-portfolio`
2. Open a terminal in that folder and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open http://localhost:3000 in your browser. Click around — case study transitions, hover effects, mobile view (resize the window).
4. Stop the server with `Ctrl + C` when done.

If `npm install` fails, your Node version is likely too old — reinstall Node LTS and retry.

---

## Step 2 — Personalize (10 min)

Do these before deploying (all also listed in README.md):

1. **Resume:** copy your resume PDF into the `public/` folder and name it exactly `resume.pdf`
2. **Calendly:** in `app/page.tsx`, find `https://calendly.com/YOUR-CALENDLY` and replace it with your real Calendly link. No Calendly? Delete that whole `<a className="contact-row" ...>...</a>` block.
3. **Content check:** skim `lib/cases.ts` — every case study claim should be something you can speak to in an interview. Edit any wording there; the site rebuilds automatically in dev mode.

---

## Step 3 — Push to GitHub (5 min)

1. Go to https://github.com/new
   - Repository name: `portfolio` (or anything you like)
   - Visibility: **Private** is fine — Vercel can still deploy it
   - Do NOT initialize with a README (you already have one)
   - Click **Create repository**
2. In your terminal, inside the project folder:
   ```bash
   git init
   git add .
   git commit -m "Portfolio v1"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
   git push -u origin main
   ```
   (Replace `YOUR-USERNAME` with your GitHub username. GitHub will show you these exact commands on the new-repo page.)
3. If git asks who you are:
   ```bash
   git config --global user.name "Aashritha Atimyala"
   git config --global user.email "aashrithaatimyala@gmail.com"
   ```
   then re-run the commit and push.

---

## Step 4 — Deploy on Vercel (5 min)

1. Go to https://vercel.com and click **Sign Up** → **Continue with GitHub** (this links the two accounts)
2. On your Vercel dashboard, click **Add New… → Project**
3. Find your `portfolio` repository in the list and click **Import**
4. Vercel auto-detects Next.js — you don't need to change any settings. Click **Deploy**.
5. Wait ~1–2 minutes. You'll get a live URL like `https://portfolio-xxxx.vercel.app`

That's it — the site is live. Open the URL on your phone too and check it.

**From now on:** every time you `git push` to `main`, Vercel automatically redeploys. Editing a case study is: edit `lib/cases.ts` → `git add . && git commit -m "update" && git push` → live in ~1 minute.

---

## Step 5 — Custom domain (optional, 10 min + ~$10–15/yr)

A custom domain (e.g. `aashritha.dev`) looks noticeably more professional on a resume than a `.vercel.app` URL.

1. Buy a domain. Easiest options:
   - **Directly in Vercel:** Project → Settings → Domains → search and buy. Zero DNS setup.
   - Or any registrar (Namecheap, Cloudflare, Porkbun)
2. In Vercel: your project → **Settings → Domains → Add** → type your domain
3. If bought elsewhere, Vercel shows you DNS records to add at your registrar:
   - An **A record** pointing to Vercel's IP, and/or a **CNAME** for `www` → `cname.vercel-dns.com`
   - Add them in your registrar's DNS panel; propagation usually takes minutes, occasionally a few hours
4. Vercel provisions HTTPS automatically — nothing to do.

Good domain ideas: `aashritha.dev`, `atimyala.com`, `aashrithaatimyala.com`

---

## Step 6 — After launch checklist

- [ ] Add the URL to your **LinkedIn** (Contact info → Website, and in your headline/About)
- [ ] Add it to your **resume** header
- [ ] Test on a real phone (not just resized browser)
- [ ] Run a Lighthouse check: Chrome DevTools → Lighthouse → Analyze. You should see 90+ scores; the site is fully statically generated.
- [ ] Share the link in job applications — case study pages have their own URLs, so you can link a specific case study directly in a cover letter (e.g. `/work/genai-knowledge-platform` when applying to GenAI roles)

---

## Troubleshooting

- **Build fails on Vercel with a font error:** rare transient Google Fonts hiccup — click Redeploy.
- **Resume link 404s:** the file must be at `public/resume.pdf`, all lowercase.
- **3D scene not showing:** it's intentionally disabled on mobile, touch devices, and for users with reduced-motion enabled — that's the performance/accessibility design, not a bug.
- **Want to change colors/fonts:** all design tokens are at the top of `app/globals.css`; fonts are in `app/layout.tsx`.
