import type { Roadmap } from "../types";

export const roadmaps: Roadmap[] = [
  {
    id: "frontend",
    title: "Frontend Developer",
    subtitle: "From your first HTML page to polished, production-ready interfaces.",
    category: "Development",
    level: "Beginner friendly",
    accent: "violet",
    topics: [
      { id: "html", title: "HTML foundations", description: "Understand semantic markup, document structure, forms, and accessible page content.", duration: "1 week", level: "Beginner", category: "Foundations", resources: [{ label: "MDN HTML guide", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content" }] },
      { id: "css", title: "CSS & responsive design", description: "Learn the cascade, layouts, Flexbox, Grid, responsive breakpoints, and styling systems.", duration: "2 weeks", level: "Beginner", category: "Foundations", resources: [{ label: "MDN CSS guide", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics" }] },
      { id: "js", title: "JavaScript essentials", description: "Work with variables, functions, arrays, objects, DOM events, and asynchronous code.", duration: "3 weeks", level: "Beginner", category: "Programming", resources: [{ label: "javascript.info", url: "https://javascript.info/" }] },
      { id: "git", title: "Git & GitHub", description: "Track changes, create branches, open pull requests, and collaborate with others.", duration: "4 days", level: "Beginner", category: "Workflow", resources: [{ label: "Git handbook", url: "https://guides.github.com/introduction/git-handbook/" }] },
      { id: "react", title: "React fundamentals", description: "Build component-based interfaces with props, state, hooks, and reusable patterns.", duration: "2 weeks", level: "Intermediate", category: "Frameworks", resources: [{ label: "React documentation", url: "https://react.dev/learn" }] },
      { id: "typescript", title: "TypeScript", description: "Add static types, model data safely, and make larger front-end projects easier to maintain.", duration: "1 week", level: "Intermediate", category: "Programming", resources: [{ label: "TypeScript handbook", url: "https://www.typescriptlang.org/docs/" }] },
      { id: "apis", title: "APIs & data fetching", description: "Connect interfaces to REST APIs, handle loading and error states, and manage server data.", duration: "1 week", level: "Intermediate", category: "Web", resources: [{ label: "MDN Fetch API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API" }] },
      { id: "testing", title: "Testing & accessibility", description: "Write component tests and improve keyboard navigation, semantics, and inclusive design.", duration: "1 week", level: "Advanced", category: "Quality", resources: [{ label: "Testing Library", url: "https://testing-library.com/docs/" }, { label: "WAI tutorials", url: "https://www.w3.org/WAI/tutorials/" }] },
      { id: "deploy", title: "Ship a portfolio project", description: "Build, document, optimize, and deploy a complete application for real users.", duration: "2 weeks", level: "Advanced", category: "Projects", resources: [{ label: "Vite deployment guide", url: "https://vite.dev/guide/static-deploy" }] }
    ]
  },
  {
    id: "python",
    title: "Python & Data",
    subtitle: "Learn Python, work with real datasets, and communicate insights.",
    category: "Data",
    level: "Beginner friendly",
    accent: "cyan",
    topics: [
      { id: "py-start", title: "Python basics", description: "Learn syntax, variables, control flow, functions, and core data structures.", duration: "2 weeks", level: "Beginner", category: "Foundations", resources: [{ label: "Python tutorial", url: "https://docs.python.org/3/tutorial/" }] },
      { id: "py-tools", title: "Developer workflow", description: "Use virtual environments, pip, notebooks, Git, and readable project structure.", duration: "1 week", level: "Beginner", category: "Workflow", resources: [{ label: "Python packaging guide", url: "https://packaging.python.org/en/latest/" }] },
      { id: "numpy", title: "NumPy & pandas", description: "Clean, transform, inspect, and analyze tabular and numerical data.", duration: "2 weeks", level: "Intermediate", category: "Data", resources: [{ label: "pandas getting started", url: "https://pandas.pydata.org/docs/getting_started/" }] },
      { id: "viz", title: "Data visualization", description: "Choose useful charts and build clear, honest visual explanations of data.", duration: "1 week", level: "Intermediate", category: "Data", resources: [{ label: "Matplotlib tutorials", url: "https://matplotlib.org/stable/tutorials/" }] },
      { id: "sql", title: "SQL foundations", description: "Query relational data with joins, grouping, filtering, and basic database design.", duration: "1 week", level: "Intermediate", category: "Databases", resources: [{ label: "SQLBolt", url: "https://sqlbolt.com/" }] },
      { id: "project", title: "End-to-end data project", description: "Find a dataset, ask a question, analyze it, visualize findings, and publish your work.", duration: "2 weeks", level: "Advanced", category: "Projects", resources: [{ label: "Kaggle datasets", url: "https://www.kaggle.com/datasets" }] }
    ]
  },
  {
    id: "uiux",
    title: "UI/UX Designer",
    subtitle: "Build the skills to research, design, prototype, and test digital products.",
    category: "Design",
    level: "Beginner friendly",
    accent: "orange",
    topics: [
      { id: "principles", title: "Design principles", description: "Explore hierarchy, contrast, spacing, alignment, typography, and visual balance.", duration: "1 week", level: "Beginner", category: "Foundations", resources: [{ label: "Laws of UX", url: "https://lawsofux.com/" }] },
      { id: "research", title: "User research", description: "Learn to ask useful questions, identify needs, and synthesize research findings.", duration: "1 week", level: "Beginner", category: "Research", resources: [{ label: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/" }] },
      { id: "wireframes", title: "Wireframing", description: "Turn user needs into flows, information architecture, and low-fidelity layouts.", duration: "1 week", level: "Intermediate", category: "Design", resources: [{ label: "Figma resources", url: "https://www.figma.com/resource-library/" }] },
      { id: "visual", title: "Visual interface design", description: "Create consistent components, color systems, responsive screens, and design tokens.", duration: "2 weeks", level: "Intermediate", category: "Design", resources: [{ label: "Material Design", url: "https://m3.material.io/" }] },
      { id: "prototype", title: "Prototyping & testing", description: "Make interactive prototypes, run usability tests, and iterate from evidence.", duration: "1 week", level: "Advanced", category: "Validation", resources: [{ label: "Usability.gov", url: "https://www.usability.gov/" }] },
      { id: "case-study", title: "Publish a case study", description: "Tell the story of a design problem, process, decisions, and measurable outcomes.", duration: "1 week", level: "Advanced", category: "Portfolio", resources: [{ label: "Figma community", url: "https://www.figma.com/community" }] }
    ]
  }
];
