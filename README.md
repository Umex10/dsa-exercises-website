# LeetCode solutions in Java

A small website that turns my [dsa-exercises](https://github.com/Umex10/dsa-exercises) repository into a
searchable index: **36 LeetCode problems**, each with the approach, time and space complexity, my notes and
the Java solution.

**[Open the live site](https://dsa-exercises-website.vercel.app)** &nbsp;|&nbsp;
[Solutions repository](https://github.com/Umex10/dsa-exercises)

<img src="docs/screenshots/dsa-home.jpg" width="100%" alt="Index of all solved problems with difficulty breakdown, search and level filter"/>

## What you can do

| | |
|---|---|
| <img src="docs/screenshots/dsa-detail.jpg" alt="A problem page with approach, complexity and the Java solution"/> | **Read a solution.** Approach, level, time and space complexity next to the full Java code with syntax highlighting. |
| <img src="docs/screenshots/dsa-detail-english.jpg" alt="The same notes translated to English"/> | **Switch language.** My notes are written in German while I learn; one click translates them to English and keeps code blocks untouched. |
| <img src="docs/screenshots/mobile/dsa-home.jpg" width="220" alt="Index on mobile"/> <img src="docs/screenshots/mobile/dsa-detail.jpg" width="220" alt="Problem page on mobile"/> | **Search and filter.** Find a problem by name or technique ("two pointers", "stack") and filter by level. Works on phones too. |

## Why

I practise data structures and algorithms in Java next to my studies and my working-student job. Writing a short
"Merksatz" (rule of thumb) for every problem makes me explain the idea in my own words. This site makes that
archive readable for anyone, without opening dozens of folders on GitHub.

## How it works

- **Content lives in a separate repo.** Each problem is a folder with a Markdown note and a `.java` file.
  The site reads the repository tree with **one** GitHub API call and fetches the files from
  `raw.githubusercontent.com`, so it stays well under GitHub's rate limit even without a token.
- **Static generation with hourly revalidation.** Every problem page is pre-rendered at build time
  (`generateStaticParams`) and refreshed once an hour, so a new solution shows up without a redeploy.
- **A forgiving parser.** The notes come from a Notion export, so the parser reads both front matter and
  `Key: value` lines (`Ansatz`, `Laufzeit`, `Level`, …), removes private Notion links and falls back to the
  latest `*.txt` attempt when a folder has no `.java` file yet.
- **Translation API route.** `/api/translate` swaps code blocks and HTML for placeholders before sending the
  text to Google Translate, then restores them and repairs Markdown headings.

## Tech stack

Next.js (App Router, SSG + ISR), TypeScript, Tailwind CSS, react-markdown, Shiki for syntax highlighting.

## Run it locally

```bash
npm install
npm run dev
```

Optional `.env.local`:

```env
OWNER=Umex10          # GitHub user that owns the solutions repo
REP=dsa-exercises     # repository name
BRANCH=main
TK=github_pat_...     # only needed for private repos or very frequent rebuilds
```

The site runs on [http://localhost:3000](http://localhost:3000).

---

Built by [Umejr Dzinovic](https://github.com/Umex10).
