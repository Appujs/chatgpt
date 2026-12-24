# SkillGraph ✳

**Turn ambitious learning goals into clear, visual roadmaps.**

SkillGraph is an open-source learning roadmap dashboard. Choose a curated path, explore topics in sequence, open recommended learning resources, and track your progress as you go.

![SkillGraph preview](https://placehold.co/1200x650/111629/ffffff?text=SkillGraph+Learning+Roadmaps)

## Features

- **Curated learning paths** — Frontend Developer, Python & Data, and UI/UX Designer.
- **Visual learning journey** — follow topics in a clear, ordered path.
- **Progress tracking** — mark topics complete and see your progress update instantly.
- **Local persistence** — progress is saved in your browser using `localStorage`.
- **Search and filters** — find topics by title, description, category, or difficulty.
- **Learning resources** — open documentation and recommended learning links.
- **Progress export** — download your current roadmap progress as JSON.
- **Responsive UI** — works on desktop, tablet, and mobile.

## Tech stack

- React 18
- TypeScript
- Vite
- Lucide React
- CSS

No backend or API key is required. SkillGraph runs entirely in your browser.

## Getting started

### Requirements

- Node.js 18.0 or newer
- npm (included with Node.js)

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/skillgraph.git
cd skillgraph
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### Production build

```bash
npm run build
npm run preview
```

The production-ready files are generated in the `dist/` directory.

## Project structure

```text
skillgraph/
├── public/
├── src/
│   ├── data/
│   │   └── roadmaps.ts
│   ├── App.tsx
│   ├── main.tsx
│   ├── styles.css
│   └── types.ts
├── .gitignore
├── index.html
├── LICENSE
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Customize roadmaps

Roadmap content lives in `src/data/roadmaps.ts`. Add a new object to the `roadmaps` array using the `Roadmap` and `Topic` types from `src/types.ts`.

Each topic supports:

- `id`: unique identifier used to store progress
- `title`: topic name
- `description`: short learning objective
- `duration`: estimated learning time
- `level`: `Beginner`, `Intermediate`, or `Advanced`
- `category`: topic grouping
- `resources`: array of `{ label, url }` learning links

Use unique topic IDs. Progress is stored by topic ID in browser local storage.

## Privacy

SkillGraph does not send learning progress to a server. Progress is stored locally in the browser. Clearing the browser's site data will clear saved progress. The external resource links and Google Fonts stylesheet may connect to third-party services when used.

## Roadmap

Potential future improvements:

- User-created and shareable roadmaps
- Drag-and-drop roadmap editor
- Prerequisite dependency graph view
- Optional account sync and cloud backup
- Community-submitted roadmap directory
- Import/export complete roadmap definitions
- Internationalization

## Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-feature`.
3. Make your changes and run `npm run build`.
4. Commit: `git commit -m "Add my feature"`.
5. Push your branch and open a pull request.

For substantial changes, open an issue first to discuss the proposal.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
