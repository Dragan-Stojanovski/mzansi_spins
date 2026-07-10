# MzansiSpins

A static, no-build-step site comparing South African casino welcome bonuses (Pantherbet, 10bet, Hollywoodbets). Built as plain HTML/CSS/JS specifically so it deploys cleanly on GitHub Pages with zero tooling.

## File structure

```
index.html                  Homepage — bonus board hero + comparison cards + FAQ
reviews/pantherbet.html     Full Pantherbet review
reviews/10bet.html          Full 10bet review
reviews/hollywoodbets.html  Full Hollywoodbets review
assets/css/style.css        Shared design system (colors, type, components)
assets/js/main.js           Mobile nav, sticky claim bar, spin-dial rating gauges
robots.txt
sitemap.xml
```

## Deploying to GitHub Pages

1. Create a new GitHub repository (public, since GitHub Pages on the free tier requires a public repo unless you're on GitHub Enterprise/Pro).
2. Push this folder's contents to the repo root (not inside a subfolder), e.g.:
   ```
   git init
   git add .
   git commit -m "Initial MzansiSpins site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. Your site goes live at `https://<your-username>.github.io/<your-repo>/` within a minute or two.

### Using your own domain (e.g. mzansispins.com)

All canonical URLs, Open Graph tags, `sitemap.xml`, and JSON-LD schema in this project are pre-set to `https://mzansispins.com/`. If that's your real domain:
1. Add a file named `CNAME` (no extension) to the repo root containing just: `mzansispins.com`
2. Point your domain's DNS at GitHub Pages (an `A` record to GitHub's IPs, or a `CNAME` record to `<your-username>.github.io` if using a subdomain) — see GitHub's "Managing a custom domain" docs for current IPs.
3. Back in **Settings → Pages**, enter the custom domain and enable **Enforce HTTPS** once it's verified.

If you're **not** using that domain, find-and-replace `https://mzansispins.com/` across the HTML/XML files with your actual URL first — search engines penalize mismatched canonical tags.

## Things to swap before launch

- **Logos:** each casino currently shows a styled text wordmark, not the official logo (I avoided pulling real brand marks in to sidestep trademark issues). Grab the official logo files from each affiliate program's marketing/creatives dashboard and drop them into an `assets/img/` folder, then swap the `<span class="wordmark">` blocks for `<img>` tags.
- **Ratings:** the 4.6 / 4.7 / 4.8 scores are illustrative placeholders wired into the spin-dial gauge and the JSON-LD `Review` schema. Replace them with scores from your own real methodology — Google's structured data policies require ratings to reflect genuine assessment, not filler numbers.
- **"Updated July 2026" / `datePublished`:** update these whenever you refresh bonus terms — stale dates on a comparison page hurt both trust and SEO.
- **Bonus terms themselves:** operators change wagering requirements, caps and codes without much notice. Re-verify the figures in this build (sourced from your provided data) against each operator's live terms page periodically.

## Notes on the build choices

- **No framework/build step:** GitHub Pages serves static files directly — plain HTML avoids needing a Next.js export + GitHub Actions pipeline, which is extra complexity you don't need for a 4-page site, and it keeps load times low on the mobile networks most SA visitors are using.
- **`rel="sponsored noopener"` on every affiliate link:** this is Google's recommended markup for paid/affiliate outbound links — it avoids passing raw PageRank in a way that can trigger a manual action, and `noopener` is a security best practice for `target="_blank"` links.
- **Responsible gambling footer + affiliate disclosure on every page:** standard, and generally expected, practice for gambling affiliate content in South Africa.
