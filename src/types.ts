export type Topic = {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  resources: { label: string; url: string }[];
};

export type Roadmap = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  level: string;
  accent: string;
  topics: Topic[];
};
