# Promptuary AI Product Management

A course for people who own an AI feature: choose the use case, set its limits, test it with 30 cases, count the cost of a finished task, and decide on the launch. No code. Every lesson can be read, presented as slides and downloaded.

```sh
npm ci
npm start          # http://localhost:8800, builds again when content/ changes
```

| Command | What it does |
|---|---|
| `npm run build` | checks the content and writes the pages and slides in `site/` |
| `npm test`, `npm run lint` | saved data, search, slides, and the numbers of the running case |
| `npm run check` | opens every lesson and every slide in Chrome |
| `npm run links` | opens every outside link |
| `npm run logo` | draws the logo, the icons and the picture for shared links |
| `npm run files` | makes the practice sheets and templates in `site/files/` (needs uv and LibreOffice) |

Lessons are in `content/`, the page is in `site/`. How to write a lesson is in [CLAUDE.md](CLAUDE.md).
