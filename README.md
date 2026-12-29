# Jayesh Pote — Personal Portfolio

A responsive personal portfolio built with React, Vite, Tailwind CSS, Framer Motion and Lucide.

## Run locally

Requires Node.js 22.12 or newer.

```bash
npm install
copy .env.example .env
npm run dev
npm run build
```

## Deploy to GitHub Pages

The `main` branch is configured to build and deploy through GitHub Actions. Enable **Settings → Pages → Build and deployment → GitHub Actions** in the `Portfolio` repository. After pushing to `main`, the portfolio will be available at <https://jayeshpote55.github.io/Portfolio/>.

## Add your real content

Your profile, skills, education, training, certificates and publication are initialized from the old portfolio you shared. Edit `src/data/profile.js` to update them. Edit `src/data/projects.js` to add projects, screenshots, source/live links and video.

The first profile/hero section is controlled by these fields in `src/data/profile.js`: `name`, `role`, `headline`, `availability`, `location`, `photo`, `intro`, and `homeSummary`. Replace `public/portfolio/profile.jpeg` to change the profile photo.

The photo, certificate scans, award photo, publication PDF and project video are in `public/portfolio/`. Add contact email and public social profile overrides in `.env` if needed. These `VITE_` values are public in the built website; never put passwords or private keys there.
