# DSA Exercises

Welcome to my **DSA (Data Structures & Algorithms) exercises coded by me**! 🚀

This website is an interactive showcase of the programming exercises I have solved (mostly from LeetCode and similar platforms).

🔗 **[Go to the live website](https://dsa-exercises-website.vercel.app)**
📂 **[Go to the repository with the actual exercises.](https://github.com/Umex10/dsa-exercises)**

<div align="center">
  <img src="docs/screenshots/dsa-home.jpg" width="100%" alt="DSA Solutions — issue overview with search and difficulty filters"/>
  <br/>
  <sub>Issue overview — search, difficulty filters and the time/space complexity of every solution.</sub>
</div>

<div align="center">
  <img src="docs/screenshots/dsa-detail.jpg" width="100%" alt="A single issue with its approach, notes and Java solution"/>
  <br/>
  <sub>A single issue — the approach, my notes and the Java solution, pulled live from the exercises repo.</sub>
</div>

**On mobile:**

<table>
<tr>
<td width="50%"><img src="docs/screenshots/mobile/dsa-home.jpg" width="100%" alt="Issue overview on mobile"/></td>
<td width="50%"><img src="docs/screenshots/mobile/dsa-detail.jpg" width="100%" alt="A single issue on mobile"/></td>
</tr>
</table>

## 🎯 Motivation & Goal

The main purpose of this project is to document my learning progress in algorithms and data structures. At the same time, I use this platform to stand out in **job applications and interviews**.

It shows potential employers:
1. That I continuously and independently work on the fundamentals of computer science and complex problem solving.
2. That I know modern frontend technologies well enough to fetch data dynamically via APIs and present it as a fully-fledged web application.

## ✨ Features

- **Automatic fetching (GitHub API):** The site pulls my solutions, markdown notes and the written code dynamically from my GitHub repository.
- **Performance metrics:** Every solution shows the runtime, the memory usage and the difficulty of the exercise.
- **Clean presentation:** Problem descriptions and solution approaches are perfectly readable in dark mode thanks to markdown parsing and syntax highlighting.
- **Responsive design:** Fully optimized for desktop and mobile with Tailwind CSS.

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Directory)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Content processing:** React Markdown & Rehype Raw

## 🚀 Run it locally

To start the project locally, clone the repository and install all dependencies:

```bash
npm install
```

Create a `.env.local` file in the root directory so you don't hit the GitHub API rate limit:

```env
OWNER="Umex10"
REP="dsa-exercises"
TK="Your_GitHub_Personal_Access_Token"
```

Then start the development server:

```bash
npm run dev
```

The application is now available at [http://localhost:3000](http://localhost:3000)!
