// What is special about this course. Everything in kit/ is shared and copied from ../learn-kit: never edit it here.
export const APP_VERSION = "0.3";
export const RELEASES = [
  { version: "0.3", date: "2026-12-29", notes: ["See the slides without the logo and the name: press Slides, then Hide Promptuary branding", "New first lesson: what AI product management is, and what belongs to it", "The page keeps its colours while you download slides"] },
  { version: "0.2", date: "2026-12-29", notes: ["Five modules, from choosing a use case to the go/no-go decision, with slides, practice files and a quiz"] },
];

// Names are permanent: they hold people's progress.
export const KEYS = { look: "ai-product-look", seen: "ai-product-seen-version", read: "ai-product-read", theme: "ai-product-theme", contrast: "ai-product-contrast", motion: "ai-product-motion", speech: "ai-product-speech", library: "ai-product-library", remember: "ai-product-remember", ai: "ai-product-ai", cards: "ai-product-cards", language: "ai-product-language", backup: "ai-product-last-backup", reading: "ai-product-reading", slides: "ai-product-slides" };

export const COURSE = {
  app: "promptuary-ai-pm", // in the names of backups, and the repo on GitHub: never change it
  name: "AI Product Management",
  called: "AI Product Management", // in a sentence: "a backup from …"
  about: "A course for product managers, founders and business analysts who own an AI feature. No code, and no account.",
  credit: "Every lesson links to its sources. This course is not made by the makers of them. The companies, people, tickets and numbers in the running case are invented.",
  sample: { text: "Thirty cases can stop a bad launch. They can’t prove a good one, even when every case passes.", code: "=COUNTIF(D2:D31, \"pass\") / 30" }, // in Settings, Reading
  tryWord: "refund", // a word the search always finds
  offline: true, // is there a sw.js?
  colour: (name) => `var(--pr-${name})`, // the colour of a module, named in its first line in content/
  corrections: {}, // lesson: [["2026-12-24", "What was wrong, and what is right now"]]. Readers see it at the end of the lesson
  kinds: { v: "pr-violet-ink", m: "pr-magenta-ink", c: "pr-coral-ink", a: "pr-amber-ink", t: "pr-teal-ink" }, // the colours of boxes in drawings
  help: [
    ["Getting started", "<p>Begin with the first lesson and press Next. The modules build on each other, so take them in order. Short of time? The second path is only the evaluation set.</p><p><button class=\"btn\" data-go=\"paths\">Show the paths</button></p>"],
    ["Practice files", "<p>Sheets and templates are linked in the lessons and download to your device. Everything in them is invented. Never put real customer data into them.</p><p><button class=\"btn\" data-go=\"map\">Show every lesson</button></p>"],
  ],
};
