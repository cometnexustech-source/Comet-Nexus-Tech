# CometNexusTech Website

Static, dependency-free marketing site for CometNexusTech: Business Central (ERP), Power Platform, software development and SaaS product services.

## Structure
- `index.html`, `erp-business-central.html`, `power-platform.html`, `software-development.html`, `saas-products.html`, `contact.html`, `404.html`
- `assets/styles.css`, `assets/main.js`, `assets/favicon.svg`
- `robots.txt`, `sitemap.xml`

## Before going live
1. Replace `https://www.cometnexustech.com` with your real domain in every HTML file, `robots.txt` and `sitemap.xml`.
2. Replace `hello@cometnexustech.com` with your real email (HTML files and `assets/main.js`).
3. Connect the contact form to a form service (Formspree, Netlify Forms or a Power Automate HTTP trigger). It currently opens the visitor's email app.
4. Update `lastmod` dates in `sitemap.xml` when pages change, then submit the sitemap in Google Search Console and Bing Webmaster Tools.

## Run locally
    python3 -m http.server 8000

## Deploy
GitHub Pages: Settings > Pages > Deploy from branch `main` / root. Netlify, Vercel and Cloudflare Pages also work with no build step.
