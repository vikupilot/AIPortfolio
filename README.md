# Vivek Kumar Kushwaha — Portfolio

A minimalistic, fully static, **JSON-driven** personal brand website built for **Senior Software Engineer & Tech Content Creator** Vivek Kumar Kushwaha.

Every piece of portfolio content — profile details, work experience, skills, projects, achievements, certifications, education, social links, Instagram reels, YouTube videos, and research report links — lives in JSON files inside `frontend/src/resources/`. You can update your site without editing React components and without any backend or database.

---

## 1. Install & Run Locally

### Prerequisites
- **Node.js** 18+ (LTS recommended)
- **Yarn** 1.22+ (or **npm**)

### Commands
```bash
cd frontend
yarn install      # or: npm install
yarn start        # or: npm start  -> http://localhost:3000
```

> **Note:** The repository includes a legacy `backend/` folder (FastAPI/MongoDB stub from the original scaffold). It is **not required** and is not used by the portfolio.

---

## 2. Project Folder Structure

```text
Portfolio/
├── frontend/
│   ├── public/
│   │   ├── assets/
│   │   │   ├── favicon.svg
│   │   │   ├── og-preview.svg
│   │   │   ├── profile-placeholder.svg
│   │   │   └── content/
│   │   │       ├── agentic-ai.svg
│   │   │       ├── cybersecurity.svg
│   │   │       ├── research.svg
│   │   │       └── robotics.svg
│   │   ├── index.html          # SEO metadata, Open Graph, JSON-LD, fonts
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   ├── src/
│   │   ├── resources/          # <-- Single source of truth (edit these JSON files!)
│   │   │   ├── site-config.json
│   │   │   ├── profile.json
│   │   │   ├── experience.json
│   │   │   ├── skills.json
│   │   │   ├── projects.json
│   │   │   ├── achievements.json
│   │   │   ├── certifications.json
│   │   │   ├── education.json
│   │   │   ├── social-links.json
│   │   │   └── content-library.json
│   │   ├── components/         # Reusable UI primitives (SmartImage, SocialIcon, etc.)
│   │   ├── sections/           # Page sections (Hero, About, Experience, Content, etc.)
│   │   ├── hooks/              # useActiveSection, useInView
│   │   ├── utils/              # portfolioData.js (loader/validator), urls.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.css
│   ├── craco.config.js
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

> **Why `frontend/src/resources/`?**
> Create React App (`react-scripts` + CRACO) bundles files inside `src/` natively, enabling instant load times, zero runtime fetch errors, hot reload when you edit JSON, and safe subpath hosting (such as GitHub Pages) without fragile webpack hacks.

---

## 3. Update Personal Information & Resume

Edit `frontend/src/resources/profile.json`:
- Update `name`, `greeting`, `headline`, `shortIntro`, `location`, `email`, `phone`, `about.paragraphs`, `about.pillars`, `about.stats`, and `about.interests`.
- **Profile Photo:** Save your photo to `frontend/public/assets/profile.jpg` and update:
  ```json
  "profileImage": "/assets/profile.jpg"
  ```
- **Resume PDF:** Save your PDF to `frontend/public/assets/Vivek_Kumar_Kushwaha_Resume.pdf` and set:
  ```json
  "resumeUrl": "/assets/Vivek_Kumar_Kushwaha_Resume.pdf",
  "resumeAvailable": true
  ```
- **SEO & Branding:** Edit `frontend/src/resources/site-config.json` (and mirror critical `<meta>` tags in `frontend/public/index.html` for crawlers that don't execute JavaScript). You can also toggle entire sections on or off under `site-config.json -> sections`.

---

## 4. Add Experience, Projects, Skills, Achievements & Certifications

- **Experience:** Add an object to the top of `frontend/src/resources/experience.json` (it renders in the order listed). Provide `company`, `monogram`, optional `logo`, `role`, `duration`, `location`, `employmentType`, `project`, `summary`, `responsibilities`, `achievements`, and `technologies`.
- **Projects:** Add an object to `frontend/src/resources/projects.json` with `id`, `name`, `organization`, `category`, `duration`, `featured`, `description`, `technologies`, `achievements`, and optional `image`, `logo`, `githubUrl`, `externalUrl`.
- **Skills:** Edit `frontend/src/resources/skills.json` under `categories`. No arbitrary proficiency percentages are used.
- **Achievements / Certifications / Education:** Edit `achievements.json`, `certifications.json`, and `education.json`.

---

## 5. Add or Update Social Media Accounts

Edit `frontend/src/resources/social-links.json`. Supported official SVG `icon` keys: `linkedin`, `github`, `youtube`, `instagram`, `x`, `twitter`, `leetcode`, `code`, `mail`, `globe`.

Example entry (remove `"isPlaceholder": true` once you add your real URL):

```json
{
  "id": "instagram",
  "platform": "Instagram",
  "icon": "instagram",
  "handle": "@your_actual_handle",
  "url": "https://www.instagram.com/your_actual_handle/",
  "description": "Short-form reels covering AI breakthroughs, cybersecurity bugs, robotics, and AGI.",
  "showInHero": true,
  "showInCreatorSection": true
}
```

All external links automatically open in a new tab with `rel="noopener noreferrer"`.

---

## 6. Daily Publishing Workflow (Live in ~30 Seconds)

You can publish daily YouTube, Instagram Reel, and Report links **from your phone or laptop** without editing code or running a database:

### Option A — One-Form GitHub Action (Recommended, works from your phone!)
1. Open your GitHub repository → **Actions** tab → **Publish Daily Content**.
2. Click **Run workflow** and select your live branch (`main` or `dev`).
3. Fill in the fields (`title`, `category`, optional `series_tag`, `published_date`, `report_url`, `video_url`, `reel_url`, `tags`). Leaving `published_date` blank uses today's IST date.
4. Click **Run workflow**. GitHub automatically updates `frontend/src/resources/content-library.json`, commits, and pushes — triggering your static host (Vercel / Netlify) to redeploy live in ~30–60 seconds.

### Option B — Local 1-Command CLI Helper
```bash
cd frontend
node scripts/add-content.mjs
```
Then commit and push.

### Option C — Manual JSON Edit
Open `frontend/src/resources/content-library.json` and add a new object inside `"entries"`.
Entries are **automatically sorted newest-first** by `publishedDate` (`YYYY-MM-DD`), and any new `category` you introduce automatically appears as a filter tab.

Example entry:

```json
{
  "id": "2026-12-30-mcp-security-deep-dive",
  "seriesTag": "Test #4",
  "title": "Securing Agentic AI Tool Calls in Production",
  "description": "A breakdown of prompt injection, over-privileged tool access, and sandboxing patterns for real-world agent workflows.",
  "category": "Cybersecurity",
  "thumbnail": "/assets/content/cybersecurity.svg",
  "publishedDate": "2026-12-30",
  "reportUrl": "https://docs.google.com/document/d/YOUR_DOC_ID/view",
  "videoUrl": "https://www.youtube.com/shorts/YOUR_VIDEO_ID",
  "reelUrl": "https://www.instagram.com/reel/YOUR_REEL_ID/",
  "tags": ["Cybersecurity", "Agentic AI", "LLM Security"]
}
```

- **Consistent 3-button layout:** Every card always displays `Report`, `YouTube`, and `Reel`. If a link is empty (`""`), that slot shows a subtle `Soon` state until you add it.
- **Supported report hosts:** Official blogs, CVE records, Google Docs, GitHub READMEs/PDFs, Notion public pages, or any `https://` URL.

---

## 7. Add New Images and Assets

1. Place images inside `frontend/public/assets/` (for example, `frontend/public/assets/content/my-reel-cover.webp`).
2. Reference them using a leading slash inside your JSON files:
   ```json
   "thumbnail": "/assets/content/my-reel-cover.webp"
   ```
3. Prefer WebP/AVIF/SVG and reasonable dimensions (`16:9` for content thumbnails, square for profile/logos).
4. Images are lazy-loaded automatically via `SmartImage` and fall back to a clean monogram if a file path is missing.

---

## 8. Build & Deploy

### Create Production Bundle
```bash
cd frontend
yarn build        # or: npm run build
```

The static bundle is generated in `frontend/build/` and can be deployed to any static host:
- **Vercel:** Set Root Directory to `frontend`, Build Command to `yarn build`, Output Directory to `build`.
- **Netlify:** Set Base Directory to `frontend`, Build Command to `yarn build`, Publish Directory to `build`.
- **GitHub Pages:** Set `"homepage"` in `frontend/package.json` to your Pages URL (e.g. `https://vikupilot.github.io/AIPortfolio`) and deploy `frontend/build/` via `gh-pages` or GitHub Actions. Update `sitemap.xml` and `robots.txt` if you use a custom domain.

---

## License

Personal portfolio code and content © Vivek Kumar Kushwaha.
