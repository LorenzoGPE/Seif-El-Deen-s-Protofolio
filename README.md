# Seif El-Deen — Portfolio

Static portfolio site for Seif El-Deen (game, web, software and mechatronics work).
Plain HTML, CSS and JavaScript — no frameworks, no build step.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home: hero, featured project, about, skills, timeline |
| `Projects.html` | All projects, with tags and experiments |
| `Roboto_Beta.html` | Roboto Beta project page |
| `In_The_Wrong_Place_And_Time.html` | In the Wrong Place and Time project page |
| `Elmahankar.html` | El Mahankar project page |
| `contact.html` | Contact details and social links |
| `404.html` | Not-found page |

## Local preview

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000/>.

## Structure

```
.
├── index.html, contact.html, ...   # pages
├── style.css                       # single stylesheet
├── site.js                         # theme toggle, reveal, scroll progress
├── images/                         # logo, hero, favicon, placeholder
├── Project_logos/                  # project covers and screenshots
├── robots.txt
└── sitemap.xml
```

## Notes

- The theme is saved in `localStorage` under `sed-theme`; the old `gpe-theme`
  key is migrated and removed automatically.
- Responsive image variants (`-800`, `-1200`) are referenced with `srcset`.
- SEO/meta URLs point to
  `https://lorenzogpe.github.io/Seif-El-Deen-s-Protofolio/`.
  Update the canonical/OG URLs if the site moves to another domain.

## Deploying with GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then save.
