# The Engineering Gazette: Corentin Lelion Ferlet's website

**Visit the site: [dexorv0.github.io](https://dexorv0.github.io)**

A newspaper-style personal website built with [Astro](https://astro.build). Every project, job and school is a small text file, so you can add or change content without touching the design.

## Run it on your computer

Open a terminal in this `website` folder, then:

```powershell
npm install      # first time only
npm run dev      # opens the site at http://localhost:4321 and reloads as you edit
npm run build    # makes the final site in dist/ (checks for errors)
```

## Where to edit what

| I want to change… | Edit this file |
|---|---|
| My name, email, LinkedIn, GitHub, the masthead motto, issue number | `src/data/site.ts` |
| The scrolling skills strip ("The Wire") and "By the Numbers" box | `src/data/site.ts` |
| The front-page lead story, "At a Glance" box, classified ads | `src/pages/index.astro` |
| The long biography and the "Life in Dates" timeline | `src/pages/profile.astro` |
| A project article | `src/content/projects/<name>.md` |
| A job / club (`kind`: `Employment`, `Engineering team`, `Club leadership` or `Part-time`; part-time jobs are left off the front page) | `src/content/experience/<name>.md` |
| A school | `src/content/education/<name>.md` |
| Colors and fonts for the whole site | top of `src/styles/global.css` (`:root { ... }`) |
| The menu links | `src/components/Masthead.astro` (the `nav` list) |

## Add a new project

1. Put its photos in `src/assets/<project-name>/` (JPG or PNG; about 2000 px wide is plenty — the site makes smaller WebP copies automatically).
2. Copy an existing file in `src/content/projects/`, rename it (the file name becomes the web address: `my-robot.md` → `/projects/my-robot/`).
3. Edit the fields between the `---` lines at the top:
   - `title`, `kicker` (small red label), `dek` (subtitle), `summary` (card text)
   - `status`: `In progress`, `Complete` or `Ongoing`
   - `period` (shown as written) and `sortDate` (YYYY-MM-DD, newest shows first)
   - `role`, `builtFor`, `team` (optional), `disciplines`, `tools`
   - `cover` (path to the cover image), `coverAlt`, `coverCaption`
   - `featured: true` puts it in the big "Projects Desk" spot on the front page
   - `draft: true` hides it from the site while you work on it
   - `livePreview` (optional, for websites): shows the real site running inside the article instead of the cover, e.g.
     ```yaml
     livePreview:
       url: "https://my-site.vercel.app/"
       caption: "The real site, running inside this page."
     ```
4. Write the article below the second `---` in normal Markdown (`## Heading`, `**bold**`, `- lists`, tables).

### Figures

An image alone on its own line becomes a numbered figure. The text in the brackets is the caption:

```markdown
![The finished board on the bench.](../../assets/my-robot/board.jpg)
```

Two or three images on the **same line**, separated by a space, become a side-by-side "plate":

```markdown
![Front view.](../../assets/my-robot/front.jpg) ![Side view.](../../assets/my-robot/side.jpg)
```

SVG drawings (schematics, block diagrams) are shown extra wide and never cropped. Visitors can click any figure to enlarge it.

## Put it online (GitHub Pages)

The workflow in `.github/workflows/deploy.yml` publishes the site every time you push to the `main` branch of the GitHub repository. For a custom domain, put the domain in `public/CNAME` and in `site` inside `astro.config.mjs`.
