import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown,
  CircleHelp, Clock3, Code2, Compass, Download, Github, GraduationCap,
  Layers3, LockKeyhole, Menu, Sparkles, Target,
  TrendingUp, X
} from "lucide-react";
import { roadmaps } from "./data/roadmaps";
import type { Roadmap, Topic } from "./types";

type Progress = Record<string, boolean>;

const STORAGE_KEY = "skillgraph-progress-v1";

function readProgress(): Progress {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as Progress;
  } catch {
    return {};
  }
}

function App() {
  const [activeRoadmapId, setActiveRoadmapId] = useState(roadmaps[0].id);
  const [progress, setProgress] = useState<Progress>(readProgress);
  const [query, setQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState("All levels");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(roadmaps[0].topics[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeRoadmap = roadmaps.find((roadmap) => roadmap.id === activeRoadmapId) ?? roadmaps[0];
  const completedCount = activeRoadmap.topics.filter((topic) => progress[topic.id]).length;
  const percent = Math.round((completedCount / activeRoadmap.topics.length) * 100);
  const currentTopic = activeRoadmap.topics.find((topic) => topic.id === selectedTopic) ?? activeRoadmap.topics[0];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    setSelectedTopic(activeRoadmap.topics[0]?.id ?? null);
  }, [activeRoadmapId]);

  const filteredTopics = useMemo(() => activeRoadmap.topics.filter((topic) => {
    const matchesQuery = `${topic.title} ${topic.description} ${topic.category}`.toLowerCase().includes(query.toLowerCase());
    const matchesLevel = levelFilter === "All levels" || topic.level === levelFilter;
    return matchesQuery && matchesLevel;
  }), [activeRoadmap, query, levelFilter]);

  function toggleComplete(topicId: string) {
    setProgress((current) => ({ ...current, [topicId]: !current[topicId] }));
  }

  function exportProgress() {
    const payload = {
      exportedAt: new Date().toISOString(),
      roadmap: activeRoadmap.title,
      completedTopics: activeRoadmap.topics.filter((topic) => progress[topic.id]).map((topic) => topic.title),
      progress: `${percent}%`
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `skillgraph-${activeRoadmap.id}-progress.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Layers3 size={21} strokeWidth={2.4} /></div>
          <span>skill<span className="brand-light">graph</span><sup>✳</sup></span>
          <button className="icon-button mobile-close" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu"><X size={19} /></button>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace-switch">
          <div className="workspace-avatar">S</div>
          <span><strong>Personal space</strong><small>Free workspace</small></span>
          <ChevronDown size={15} className="muted-icon" />
        </button>

        <div className="nav-section">
          <div className="nav-heading">LEARN</div>
          <button className="nav-link active"><Compass size={17} /> Explore roadmaps</button>
          <button className="nav-link" onClick={() => setLevelFilter("All levels")}><Target size={17} /> My learning path</button>
          <button className="nav-link" onClick={exportProgress}><TrendingUp size={17} /> Progress report</button>
        </div>

        <div className="nav-section roadmap-nav">
          <div className="nav-heading">POPULAR ROADMAPS <span>03</span></div>
          {roadmaps.map((roadmap) => (
            <button key={roadmap.id} className={`roadmap-link ${activeRoadmapId === roadmap.id ? "selected" : ""}`} onClick={() => { setActiveRoadmapId(roadmap.id); setMobileMenuOpen(false); }}>
              <span className={`roadmap-dot ${roadmap.accent}`} />
              <span>{roadmap.title}</span>
              {activeRoadmapId === roadmap.id && <span className="selected-indicator" />}
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><Sparkles size={16} /></div>
            <strong>Learning, made clear.</strong>
            <p>Small steps add up to big progress. Keep your momentum going.</p>
            <div className="upgrade-decoration">✳</div>
          </div>
          <button className="nav-link"><CircleHelp size={17} /> Help & feedback</button>
          <div className="profile-row">
            <div className="profile-avatar">A</div>
            <span><strong>Alex Morgan</strong><small>Curious learner</small></span>
            <button className="icon-button more-button" aria-label="Profile options">···</button>
          </div>
        </div>
      </aside>

      {mobileMenuOpen && <button className="mobile-backdrop" aria-label="Close navigation" onClick={() => setMobileMenuOpen(false)} />}

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><button className="mobile-menu-button icon-button" onClick={() => setMobileMenuOpen(true)} aria-label="Open menu"><Menu size={20} /></button><span>Workspace</span><span className="crumb-slash">/</span><strong>Explore roadmaps</strong></div>
          <div className="topbar-actions">
            <div className="status-pill"><span /> All progress saved</div>
            <a className="github-link" href="https://github.com" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
          </div>
        </header>

        <div className="page-wrap">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT CHAPTER STARTS HERE</div>
              <h1>Learn with <span>direction.</span></h1>
              <p className="welcome-copy">Big goals become achievable when you know what to learn next.<br className="desktop-break" /> Pick a roadmap, follow the steps, and make progress visible.</p>
            </div>
            <div className="welcome-art" aria-hidden="true">
              <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
              <div className="art-core"><GraduationCap size={34} /></div>
              <div className="art-node node-one"><Code2 size={17} /></div>
              <div className="art-node node-two"><BookOpen size={16} /></div>
              <div className="art-node node-three"><Sparkles size={16} /></div>
            </div>
          </section>

          <section className="stats-grid" aria-label="Learning statistics">
            <div className="stat-card"><div className="stat-icon purple"><BookOpen size={18} /></div><div><span className="stat-label">AVAILABLE ROADMAPS</span><strong>03 <small>curated paths</small></strong></div></div>
            <div className="stat-card"><div className="stat-icon mint"><Check size={18} /></div><div><span className="stat-label">TOPICS COMPLETED</span><strong>{roadmaps.reduce((sum, map) => sum + map.topics.filter((topic) => progress[topic.id]).length, 0).toString().padStart(2, "0")} <small>across all paths</small></strong></div></div>
            <div className="stat-card"><div className="stat-icon peach"><Clock3 size={18} /></div><div><span className="stat-label">YOUR CURRENT FOCUS</span><strong className="focus-stat">{activeRoadmap.title}</strong></div></div>
          </section>

          <section className="roadmap-section">
            <div className="section-heading">
              <div><div className="section-kicker">YOUR LEARNING JOURNEY</div><h2>Choose your roadmap</h2><p>Structured paths designed to take you from curious to capable.</p></div>
              <div className="roadmap-count"><span className="count-dot" /> {roadmaps.length} ROADMAPS</div>
            </div>

            <div className="roadmap-cards">
              {roadmaps.map((roadmap) => {
                const done = roadmap.topics.filter((topic) => progress[topic.id]).length;
                const completion = Math.round((done / roadmap.topics.length) * 100);
                return (
                  <button key={roadmap.id} className={`roadmap-card ${activeRoadmapId === roadmap.id ? "roadmap-card-active" : ""}`} onClick={() => setActiveRoadmapId(roadmap.id)}>
                    <div className="card-topline"><span className={`card-icon ${roadmap.accent}`}>{roadmap.id === "frontend" ? <Code2 size={20} /> : roadmap.id === "python" ? <TrendingUp size={20} /> : <Layers3 size={20} />}</span><span className="card-level">{roadmap.level}</span></div>
                    <h3>{roadmap.title}</h3><p>{roadmap.subtitle}</p>
                    <div className="card-meta"><span><BookOpen size={13} /> {roadmap.topics.length} topics</span><span><Clock3 size={13} /> {roadmap.id === "frontend" ? "10–12 weeks" : roadmap.id === "python" ? "8–9 weeks" : "6–7 weeks"}</span></div>
                    <div className="card-progress-label"><span>Your progress</span><strong>{completion}%</strong></div>
                    <div className="progress-track"><span style={{ width: `${completion}%` }} /></div>
                    {activeRoadmapId === roadmap.id && <span className="active-check"><Check size={12} /></span>}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="detail-section">
            <div className="detail-header">
              <div><div className="section-kicker">THE ROAD AHEAD</div><h2>{activeRoadmap.title} <span className="path-badge">Learning path</span></h2><p>{activeRoadmap.subtitle}</p></div>
              <button className="export-button" onClick={exportProgress}><Download size={15} /> Export progress</button>
            </div>

            <div className="learning-layout">
              <div className="path-panel">
                <div className="path-toolbar">
                  <div className="path-summary"><strong>{completedCount} <span>/ {activeRoadmap.topics.length}</span></strong><small>topics completed</small></div>
                  <div className="path-percent">{percent}%</div>
                </div>
                <div className="large-progress"><span style={{ width: `${percent}%` }} /></div>
                <div className="path-list">
                  {filteredTopics.length === 0 ? <div className="empty-state">No topics match your filters. Try another search.</div> : filteredTopics.map((topic, index) => {
                    const originalIndex = activeRoadmap.topics.findIndex((item) => item.id === topic.id);
                    const completed = Boolean(progress[topic.id]);
                    const selected = currentTopic.id === topic.id;
                    return (
                      <div className={`path-item ${selected ? "path-item-selected" : ""}`} key={topic.id}>
                        <div className="path-rail">
                          <button className={`step-marker ${completed ? "completed" : ""} ${selected ? "current" : ""}`} onClick={() => setSelectedTopic(topic.id)} aria-label={`Select ${topic.title}`}>
                            {completed ? <Check size={14} /> : <span>{String(originalIndex + 1).padStart(2, "0")}</span>}
                          </button>
                          {index !== filteredTopics.length - 1 && <span className={`rail-line ${completed ? "rail-done" : ""}`} />}
                        </div>
                        <button className="topic-main" onClick={() => setSelectedTopic(topic.id)}>
                          <span className="topic-category">{topic.category} <span>·</span> {topic.level}</span>
                          <strong>{topic.title}</strong>
                          <small>{topic.description}</small>
                        </button>
                        <span className="topic-duration"><Clock3 size={12} /> {topic.duration}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <aside className="topic-detail">
                <div className="detail-card-heading"><span className="detail-card-icon"><Sparkles size={17} /></span><span>TOPIC OVERVIEW</span><button className="icon-button detail-more" aria-label="More topic options">···</button></div>
                <div className="detail-topic-number">STEP {String(activeRoadmap.topics.findIndex((topic) => topic.id === currentTopic.id) + 1).padStart(2, "0")} / {String(activeRoadmap.topics.length).padStart(2, "0")}</div>
                <h3>{currentTopic.title}</h3>
                <p className="detail-description">{currentTopic.description}</p>
                <div className="detail-facts"><div><Clock3 size={15} /><span><small>ESTIMATED TIME</small><strong>{currentTopic.duration}</strong></span></div><div><Target size={15} /><span><small>DIFFICULTY</small><strong>{currentTopic.level}</strong></span></div></div>
                <div className="detail-divider" />
                <div className="resources-title"><BookOpen size={15} /> Recommended resources</div>
                <div className="resource-list">
                  {currentTopic.resources.map((resource) => <a href={resource.url} target="_blank" rel="noreferrer" key={resource.url}>{resource.label}<ArrowUpRight size={13} /></a>)}
                </div>
                <button className={`complete-button ${progress[currentTopic.id] ? "is-complete" : ""}`} onClick={() => toggleComplete(currentTopic.id)}>
                  {progress[currentTopic.id] ? <><Check size={16} /> Completed — mark as learning</> : <>Mark as complete <ArrowRight size={16} /></>}
                </button>
                <div className="privacy-note"><LockKeyhole size={12} /> Your progress is saved locally on this device.</div>
              </aside>
            </div>
          </section>

          <footer className="footer"><span>Made for curious minds. <span className="footer-spark">✳</span></span><span>SkillGraph <span>·</span> Open-source learning, one step at a time.</span></footer>
        </div>
      </main>
    </div>
  );
}

export default App;
