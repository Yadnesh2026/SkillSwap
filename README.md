# SkillSwap

SkillSwap is a responsive student skill-sharing website. It includes dedicated pages for exploring and filtering eight skills, learning how swaps work, reading about the project, and creating a sample profile.

## Pages

- `/` — Home
- `/skills/` — Searchable, filterable skill library
- `/skills/[slug]/` — Skill details and a link to the join form
- `/how-it-works/` — A practical guide to planning a skill exchange
- `/about/` — SkillSwap's purpose and principles
- `/join/` — Skill profile form

## Run locally

From this directory:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for HostPeppy or another static host

The project uses Next.js static export. Build the site with:

```bash
npm run build
```

The deployable website is generated in `out/`. Upload the **contents** of that folder to the document root for your HostPeppy domain (commonly `public_html`) using the hosting File Manager or FTP. Pages are exported as directories with `index.html` files, so their trailing-slash URLs work on standard static hosting. No Node.js server is required to serve the exported pages.

The join form currently validates the required fields in the browser and displays a confirmation. It does not store or send personal information; persistent submissions require a separately deployed API and database.
