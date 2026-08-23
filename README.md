# DSA Exercises

Willkommen zu meinem **DSA (Data Structures & Algorithms) exercises coded by me**! 🚀

Diese Website dient als interaktives Schaufenster für meine gelösten Programmieraufgaben (hauptsächlich von LeetCode und ähnlichen Plattformen).

🔗 **[Hier geht's zur Live-Website](https://dsa-exercises-website.vercel.app)**
📂 **[Zum Repository der eigentlichen Aufgaben.](https://github.com/Umex10/dsa-exercises)**

<div align="center">
  <img src="docs/screenshots/dsa-home.jpg" width="100%" alt="DSA Solutions — issue overview with search and difficulty filters"/>
  <br/>
  <sub>Issue overview — search, difficulty filters and solve count.</sub>
</div>

## 🎯 Motivation & Ziel

Der Hauptzweck dieses Projekts ist es, meinen Lernfortschritt im Bereich der Algorithmen und Datenstrukturen zu dokumentieren. Gleichzeitig nutze ich diese Plattform, um bei **Bewerbungen und Vorstellungsgesprächen** positiv herauszustechen. 

Es zeigt potenziellen Arbeitgebern:
1. Dass ich mich kontinuierlich und eigenständig mit den Grundlagen der Informatik und komplexen Problemlösungen befasse.
2. Dass ich moderne Frontend-Technologien beherrsche, um Daten über APIs dynamisch abzurufen und als vollwertige Webanwendung ansprechend zu präsentieren.

## ✨ Features

- **Automatischer Abruf (GitHub API):** Die Seite zieht sich meine Lösungen, Markdown-Notizen und den geschriebenen Code dynamisch aus meinem GitHub-Repository.
- **Leistungs-Metriken:** Zu jeder Lösung werden die Laufzeit (Runtime), der Speicherverbrauch (Memory) sowie der Schwierigkeitsgrad der Aufgabe angezeigt.
- **Saubere Darstellung:** Problembeschreibungen und Lösungsansätze werden dank Markdown-Parsing und Syntax-Highlighting perfekt lesbar im Dark Mode dargestellt.
- **Responsives Design:** Komplett optimiert für Desktop und Mobile mit Tailwind CSS.

## 🛠️ Tech-Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Directory)
- **Sprache:** TypeScript
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Inhaltsverarbeitung:** React Markdown & Rehype Raw

## 🚀 Lokal ausführen

Um das Projekt lokal zu starten, kopiere das Repository und installiere alle Abhängigkeiten:

```bash
npm install
```

Lege eine `.env.local` Datei im Root-Verzeichnis an, um das GitHub API-Rate-Limit nicht zu überschreiten:

```env
OWNER="Umex10"
REPO="dsa-exercises"
TOKEN="Dein_GitHub_Personal_Access_Token"
```

Starte danach den Development-Server:

```bash
npm run dev
```

Die Anwendung ist nun unter [http://localhost:3000](http://localhost:3000) erreichbar!
