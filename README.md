# Student Portfolio & Academic Management Website — COS 106 Term Project

A responsive, colorful, animated multi-page academic portfolio for
**Oyebola Damilare Abraham** (OyeTech Studios), built with plain HTML, CSS,
and JavaScript — no frameworks or build step required.

## Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Animated gradient hero, photo, welcome message, nav, bio, campus video |
| About Me | `about.html` | Education, work experience, skills, hobbies |
| Projects | `projects.html` | 3 projects: portfolio site + 2 data analysis projects |
| → Live dashboard | `dashboard.html` | Interactive Chart.js sales dashboard (project 3 demo) |
| Academic Planner | `planner.html` | Interactive task manager (add / complete / delete) |
| Contact | `contact.html` | Validated contact form that emails you |

## Structure

```
portfolio/
├── index.html
├── about.html
├── projects.html
├── dashboard.html     # live demo for project 3
├── planner.html
├── contact.html
├── assets/
│   ├── damilare-photo-red.jpeg      # hero photo
│   ├── damilare-photo.png           # secondary photo
│   ├── oyetech-logo.png             # brand logo
│   ├── website_dashboard.png        # screenshot used as project 3 thumbnail
│   └── Miva_Lagos_Center_Video.mp4  # campus video on the homepage
├── css/
│   └── style.css
├── js/
│   ├── main.js         # mobile nav toggle + scroll animations
│   ├── planner.js      # task manager logic + localStorage
│   ├── contact.js      # form validation + email sending
│   └── dashboard.js    # dashboard charts + region filter
└── README.md
```

## Design

Gradient hero (indigo → violet) with floating animated blobs, a photo frame,
scroll-reveal animations on cards throughout the site, gradient buttons and
stat numbers, and a Chart.js-powered live dashboard as the third project.

## Contact form → your email

The form validates input, then sends it using **Formspree**, already wired
up to your account:

```
https://formspree.io/f/xwvgpqzr
```

Every valid submission is emailed straight to **d.oyebola1963@miva.edu.ng** —
no backend server needed. If the request ever fails (e.g. no internet), the
form automatically falls back to opening the visitor's own email app,
pre-addressed and pre-filled, so a message never gets lost.

## Running locally

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Or just double-click `index.html` to open it in your browser.

## Deploying to GitHub Pages — step by step

1. **Create a repository** on GitHub (e.g. `student-portfolio`) — don't
   initialize it with a README, since you already have one.
2. **Open a terminal in this folder** and run:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio submission"
   git branch -M main
   git remote add origin https://github.com/Dareoye19/student-portfolio.git
   git push -u origin main
   ```
   (Replace the URL with your actual new repo's URL if the name differs.)
3. On GitHub, open the repository → **Settings → Pages**.
4. Under "Build and deployment", set **Source** to `Deploy from a branch`,
   branch `main`, folder `/ (root)` → click **Save**.
5. Wait 1–2 minutes, then your site is live at:
   `https://Dareoye19.github.io/student-portfolio/`
6. **Submit both links**: the GitHub repository URL and the live GitHub
   Pages URL.

### Making future changes

Any time you edit a file locally, push the update with:
```bash
git add .
git commit -m "Describe what you changed"
git push
```
GitHub Pages automatically redeploys within a minute or two of each push.

### A note on large files

`Miva_Lagos_Center_Video.mp4` may be a large file. If `git push` is slow or
rejected for size, GitHub's free plan supports files up to 100MB, but large
media is usually better served by Git LFS (`git lfs install` then
`git lfs track "*.mp4"` before your first commit) or hosting the video
externally (e.g. YouTube, unlisted) and embedding it instead.

## Requirements checklist

- **HTML:** semantic elements, forms, tables, images, hyperlinks, lists,
  video + audio — all present.
- **CSS:** external stylesheet, responsive layout, Flexbox + Grid, animated
  gradient hero, scroll-reveal animations, styled navigation, mobile menu.
- **JavaScript:** event handling, DOM manipulation, form validation +
  email sending, dynamic content updates, arrays/functions, a full
  interactive task manager, and a live interactive dashboard.
