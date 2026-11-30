# Rhandel Valdez – Portfolio Website

A free, interactive personal portfolio built with plain **HTML, CSS, and JavaScript** (no frameworks, no backend).
Designed to be hosted on **GitHub Pages** at no cost.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page content (About, Experience, Skills, Education, Contact) |
| `styles.css` | Styling, light/dark theme, responsive layout |
| `script.js` | Interactivity (typing effect, tabs, skill filters, dark mode, contact form) |
| `assets/Rhandel-Valdez-CV.pdf` | Downloadable CV linked from the "Download CV" button |

## Publish on GitHub Pages (free) – step by step

1. Sign in to <https://github.com> and click **New repository**.
2. Name it exactly **`<your-username>.github.io`** (e.g. `rhandelvaldez.github.io`). Keep it **Public**, then click **Create repository**.
3. On the repository page, click **Add file → Upload files**, drag in `index.html`, `styles.css`, `script.js`, and the `assets` folder, then click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*, set **Source: Deploy from a branch**, **Branch: main / (root)**, and click **Save**.
5. Wait 1–2 minutes, then open **`https://<your-username>.github.io`** — your site is live with free HTTPS.

Any time you edit a file and commit it, the site updates automatically.

### Optional: custom domain
Buy a domain (e.g. `rhandelvaldez.com`), add it under **Settings → Pages → Custom domain**, and point the domain's DNS to GitHub Pages as instructed there.

## Customizing

- **Text / experience / skills** – edit `index.html`. Each job is an `<article class="exp-panel">`; each skill is a `<div class="skill">` with a `--w` percentage.
- **Colors** – change the CSS variables at the top of `styles.css` (`--primary`, `--accent`, etc.).
- **Photo** – replace the `.avatar` div in `index.html` with `<img class="avatar" src="assets/photo.jpg" alt="Rhandel Valdez">` and add `object-fit: cover;` to `.avatar` in the CSS.
- **Typing roles** – edit the `roles` array at the top of `script.js`.
- **Contact form** – it opens the visitor's email app (mailto). For a real form inbox without a server, you can later connect a free service such as Formspree.

## Privacy tip
Your phone number is shown on the Contact section because it is on your CV. If you prefer not to publish it, delete the "Phone" card in `index.html`.
