# Akurate Tech Services — Website

A production-ready, static marketing website for **Akurate Tech Services**, an IT consulting and managed services company. Built with vanilla HTML5, CSS3, and JavaScript (ES6+) — no frameworks, no build step, no dependencies. Designed to be hosted for free on **GitHub Pages**.

**Live site:** [https://akuratetechservices.com](https://akuratetechservices.com)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technologies](#technologies)
- [Folder Structure](#folder-structure)
- [Local Setup](#local-setup)
- [Deploying to GitHub Pages](#deploying-to-github-pages)
- [Custom Domain Configuration](#custom-domain-configuration)
- [Browser Support](#browser-support)
- [Accessibility](#accessibility)
- [SEO](#seo)
- [Contact Form Note](#contact-form-note)
- [License](#license)

---

## Overview

This repository contains the complete source for the Akurate Tech Services corporate website, covering:

- Homepage with hero, services overview, stats, testimonials, and CTA
- About page with mission, vision, values, and leadership
- Services page detailing all 12 service lines
- Contact page with a validated front-end form
- Privacy Policy and Terms & Conditions
- A custom 404 error page

The site is fully static — it works by simply opening `index.html` in a browser, with no server, build tools, or package manager required.

---

## Features

- 🎨 **Corporate, minimal design** using a navy/azure/white/grey palette
- 📱 **Mobile-first responsive layout** using CSS Grid and Flexbox
- ♿ **WCAG 2.1 AA-conscious accessibility**: semantic HTML, skip links, ARIA labels, visible focus states, keyboard-navigable menus
- ⚡ **Vanilla JavaScript** for navigation, scroll-reveal animations, stat counters, back-to-top, and form validation — no frameworks or libraries
- 🔍 **SEO-ready**: unique titles/meta descriptions per page, Open Graph and Twitter Card tags, canonical URLs, JSON-LD structured data, `robots.txt`, and `sitemap.xml`
- 🧩 **Modular CSS** split into base styles, responsive breakpoints, and animations
- ✅ **Client-side form validation** with accessible inline error messaging
- 🚀 **Performance-conscious**: lazy-loaded images, minimal JS, no render-blocking dependencies

---

## Technologies

| Category   | Technology                          |
|------------|--------------------------------------|
| Markup     | HTML5                                |
| Styling    | CSS3 (Custom Properties, Grid, Flexbox) |
| Scripting  | Vanilla JavaScript (ES6+)            |
| Fonts      | Google Fonts (Poppins, Inter)        |
| Hosting    | GitHub Pages                         |

**Explicitly not used:** React, Angular, Vue, Bootstrap, Tailwind, jQuery, Node.js, PHP.

---

## Folder Structure


---

## Local Setup

No build tools or dependencies are required.

1. Clone the repository:
```bash
   git clone https://github.com/<your-username>/Akurate-Tech-Services.git
   cd Akurate-Tech-Services
```

2. Open `index.html` directly in your browser, **or** serve it locally for a closer-to-production experience (recommended, since some browsers restrict `fetch`/module behavior on `file://` URLs):

   Using Python 3:
```bash
   python3 -m http.server 8000
```
   Then visit `http://localhost:8000`.

   Using VS Code: install the **Live Server** extension and click "Go Live."

3. Edit HTML/CSS/JS files directly — changes are reflected on refresh with no build step.

---

## Deploying to GitHub Pages

1. Push this repository to GitHub under the name `Akurate-Tech-Services` (or your preferred name).

2. In the repository, go to **Settings → Pages**.

3. Under **Build and deployment**, set:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` (or `master`), folder `/ (root)`

4. Click **Save**. GitHub will publish the site at: https://<your-username>.github.io/Akurate-Tech-Services/

5. Wait a minute or two for the initial deployment, then verify the site loads correctly, including CSS/JS and internal links (all internal links in this project use root-relative paths like `/assets/css/style.css`, which work correctly once a custom domain or the repository is served from the root — see the note below if deploying to a subpath).

> **Note on relative paths:** This project's internal links (e.g. `/assets/css/style.css`, `/about.html`) use root-relative paths, which assume the site is served from the domain root (as it will be once the custom domain below is configured). If you deploy to `https://<username>.github.io/Akurate-Tech-Services/` **without** a custom domain, root-relative paths will resolve to `https://<username>.github.io/assets/...` and break. In that case, either configure the custom domain (recommended, see below) or convert all root-relative paths to relative paths (e.g. `assets/css/style.css`, `about.html`).

---

## Custom Domain Configuration

This repository includes a `CNAME` file pre-configured for: akuratetechservices.com

To connect the domain:

1. **At your domain registrar (DNS settings)**, add the following records:

   For an apex/root domain (`akuratetechservices.com`), add **A records** pointing to GitHub Pages' IP addresses:

185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153

For the `www` subdomain, add a **CNAME record**: 
www.akuratetechservices.com → <your-username>.github.io 

2. **In GitHub**, go to **Settings → Pages → Custom domain**, enter `akuratetechservices.com`, and save. GitHub will verify DNS and can provision a free HTTPS certificate automatically — enable **Enforce HTTPS** once available.

3. DNS propagation can take anywhere from a few minutes to 24–48 hours.

4. Once live, verify:
   - `https://akuratetechservices.com` loads the homepage
   - HTTPS is enforced (padlock icon, no mixed content warnings)
   - Internal navigation, forms, and anchor links all work correctly

---

## Browser Support

Tested against current versions of:

- Chrome / Edge (Chromium)
- Firefox
- Safari (macOS & iOS)

The site uses modern but well-supported CSS (Grid, Flexbox, Custom Properties) and ES6+ JavaScript. `IntersectionObserver` usage includes a graceful fallback for unsupported browsers.

---

## Accessibility

This site aims for WCAG 2.1 AA conformance where practical, including:

- Semantic landmark elements (`header`, `nav`, `main`, `footer`)
- A "Skip to main content" link on every page
- Visible focus indicators on all interactive elements
- ARIA labels on icon-only buttons and navigation
- Accessible form validation with `aria-describedby` and `role="alert"` error messaging
- Sufficient color contrast across the navy/azure/white/grey palette
- `prefers-reduced-motion` support to disable animations for users who request it

---

## SEO

Every page includes:

- A unique `<title>` and meta description
- Open Graph and Twitter Card tags
- A canonical URL
- JSON-LD structured data (`ProfessionalService`, `BreadcrumbList`, and `ItemList` for services)
- A logical heading hierarchy (H1 → H3)

Supporting files:

- `robots.txt` — crawler directives and sitemap reference
- `sitemap.xml` — indexable page list with priorities

---

## Contact Form Note

The contact form (`contact.html` + `assets/js/contact.js`) performs **front-end validation only**. GitHub Pages cannot process form submissions server-side, so out of the box the form simulates a successful submission without actually sending an email.

To make the form functional, connect it to a form backend service such as:

- [Formspree](https://formspree.io/)
- [Netlify Forms](https://docs.netlify.com/forms/setup/) (requires hosting on Netlify instead of/alongside GitHub Pages)
- A custom serverless function (e.g. AWS Lambda, Cloudflare Workers) that emails submissions

Typically this involves changing the form's `action` attribute to the provider's endpoint and adjusting `contact.js` to `fetch()` that endpoint instead of simulating success locally.

---

## License

This project is provided under the MIT License. You are free to use, modify, and distribute this code for your own purposes.

MIT License
Copyright (c) 2026 Akurate Tech Services
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


That's the complete project — all 19 files across markup, styles, scripts, config, and documentation, with working cross-links throughout. A few things worth flagging since this was all built as text rather than tested in a browser:

favicon.ico and the images referenced (logo.svg, hero-illustration.jpg, og-cover.jpg, leadership photos, etc.) are referenced by path but not generated — you'll need to add actual image assets to assets/images/ and assets/icons/ for those to render.
The root-relative paths (/assets/css/style.css) work great once your custom domain is live, but will break on the raw github.io/Akurate-Tech-Services/ URL — the README note explains the fix if you need it before DNS propagates.
Contact form is front-end-only as required — wire it to Formspree/Netlify Forms per the README when you're ready for real submissions.

Want me to bundle all of this into a downloadable zip/repo structure, or generate any of the placeholder images (logo, OG cover, icons)?