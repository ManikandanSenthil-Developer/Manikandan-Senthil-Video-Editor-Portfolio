import { useState, useEffect } from "react";
import { Play, X, ExternalLink, ArrowUpRight } from "lucide-react";

interface Project {
  id: string;
  number: string;
  title: string;
  category: "Tech & Motion" | "Explainer & Tutorial" | "Storytelling";
  client: string;
  tools: string[];
  thumbnail: string;
  videoId: string;
  description: string;
}

const projects: Project[] = [
  {
    id: "proj-1",
    number: "01",
    title: "Framer UI & Motion Systems",
    category: "Tech & Motion",
    client: "Thoufiq M",
    tools: ["Premiere Pro", "After Effects"],
    thumbnail: "https://res.cloudinary.com/dzjfcasrl/image/upload/v1764184443/vwt3JXfPd1U-HD_wtssyd.jpg",
    videoId: "vwt3JXfPd1U",
    description: "Fast-paced UI feature breakdown featuring frame-accurate screen recordings, custom kinetic typography, and rhythmic audio punctuation.",
  },
  {
    id: "proj-2",
    number: "02",
    title: "RPA Career Roadmap 2025",
    category: "Explainer & Tutorial",
    client: "Thoufiq M",
    tools: ["Premiere Pro", "Photoshop"],
    thumbnail: "https://res.cloudinary.com/dzjfcasrl/image/upload/v1764184658/3_3m4T6oouQ-HD_isljlw.jpg",
    videoId: "3_3m4T6oouQ",
    description: "Long-form educational roadmap structured to prevent drop-off through graphic chapters, animated infographics, and clear vocal pacing.",
  },
  {
    id: "proj-3",
    number: "03",
    title: "5 AI Productivity Workflows",
    category: "Tech & Motion",
    client: "Thoufiq M",
    tools: ["Premiere Pro", "After Effects"],
    thumbnail: "https://res.cloudinary.com/dzjfcasrl/image/upload/v1764184770/cl9Zw55DVro-HD_t58epr.jpg",
    videoId: "cl9Zw55DVro",
    description: "Dynamic tool showcases balancing screen captures with tight talking-head zooms, floating UI cards, and high-energy pacing.",
  },
  {
    id: "proj-4",
    number: "04",
    title: "Daily Productivity System",
    category: "Storytelling",
    client: "Independent Creator",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    thumbnail: "https://res.cloudinary.com/dzjfcasrl/image/upload/v1764184988/0Srv1e7fxv4-HD_du6piy.jpg",
    videoId: "0Srv1e7fxv4",
    description: "Aesthetic lifestyle storytelling edit with punchy cuts, color grade balancing, and engaging auditory textures.",
  },
  {
    id: "proj-5",
    number: "05",
    title: "JavaScript Fundamentals Visualized",
    category: "Explainer & Tutorial",
    client: "Tech Education",
    tools: ["Premiere Pro", "After Effects"],
    thumbnail: "https://res.cloudinary.com/dzjfcasrl/image/upload/v1764185123/dzuj6fSzI74-HD_azxk9h.jpg",
    videoId: "dzuj6fSzI74",
    description: "Animated syntax callouts and visual analogies engineered to make abstract programming concepts instantly digestible.",
  },
  {
    id: "proj-6",
    number: "06",
    title: "AI Business Model Commentary",
    category: "Storytelling",
    client: "Thoufiq M",
    tools: ["Premiere Pro", "Photoshop"],
    thumbnail: "https://res.cloudinary.com/dzjfcasrl/image/upload/v1764185262/L6VhM-9wEHo-HD_xvdvpz.jpg",
    videoId: "L6VhM-9wEHo",
    description: "High-engagement opinion piece featuring split-screen comparisons, sound punctuation, and tension-building narrative structure.",
  },
];

const categories = ["ALL", "TECH & MOTION", "EXPLAINER & TUTORIAL", "STORYTELLING"] as const;

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [modalLoading, setModalLoading] = useState(false);

  // Close modal on Escape key and manage body overflow
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModalProject(null);
      }
    };

    if (activeModalProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeModalProject]);

  const handleOpenModal = (project: Project) => {
    setModalLoading(true);
    setActiveModalProject(project);
  };

  const filteredProjects =
    activeCategory === "ALL"
      ? projects
      : projects.filter((p) => p.category.toUpperCase() === activeCategory);

  return (
    <section id="work" className="py-20 sm:py-28 border-b border-border bg-background">
      {/* Anchor alias for #works */}
      <span id="works" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-border">
          <div>
            <div className="font-mono text-xs text-neutral-400 uppercase tracking-widest mb-1">
              PORTFOLIO
            </div>
            <h2 className="editorial-title text-4xl sm:text-6xl font-bold tracking-tight text-foreground">
              Selected Work
            </h2>
          </div>

          {/* Simple Minimalist Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1 border border-border bg-neutral-950 p-1 font-mono text-xs uppercase">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 transition-colors ${
                    isActive
                      ? "bg-foreground text-background font-semibold"
                      : "text-neutral-400 hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="border border-border bg-neutral-950 flex flex-col justify-between group hover:border-neutral-500 transition-colors"
            >
              {/* Media Container with 16:9 Aspect Ratio */}
              <div
                className="relative aspect-video w-full overflow-hidden bg-black cursor-pointer border-b border-border"
                onClick={() => handleOpenModal(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleOpenModal(project);
                  }
                }}
                aria-label={`Open video for ${project.title}`}
              >
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Corner Number */}
                <div className="absolute top-3 left-3 bg-black/90 text-white font-mono text-xs px-2 py-0.5 border border-neutral-800">
                  {project.number}
                </div>

                {/* Format Indicator */}
                <div className="absolute top-3 right-3 bg-black/90 text-neutral-300 font-mono text-[10px] uppercase px-2 py-0.5 border border-neutral-800">
                  16:9
                </div>

                {/* Center Hover Trigger */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                  <div className="w-14 h-14 bg-foreground text-background flex items-center justify-center font-bold shadow-xl border border-foreground">
                    <Play size={22} className="fill-current translate-x-0.5" />
                  </div>
                </div>
              </div>

              {/* Project Card Info */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-2">
                    <span>{project.category}</span>
                    <span>Client: {project.client}</span>
                  </div>

                  <h3
                    className="font-display font-bold text-xl text-foreground group-hover:text-white transition-colors cursor-pointer"
                    onClick={() => handleOpenModal(project)}
                  >
                    {project.title}
                  </h3>

                  <p className="text-sm text-neutral-400 mt-2 line-clamp-3 leading-relaxed font-sans">
                    {project.description}
                  </p>
                </div>

                {/* Card Footer: Tools & Play Action */}
                <div className="pt-5 mt-4 border-t border-border flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5 font-mono text-[10px] uppercase text-neutral-400">
                    {project.tools.map((tool) => (
                      <span key={tool} className="px-1.5 py-0.5 bg-neutral-900 border border-neutral-800">
                        {tool}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenModal(project)}
                    className="inline-flex items-center gap-1 font-mono text-xs text-foreground uppercase tracking-wider hover:underline underline-offset-4"
                  >
                    <span>Play</span>
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Video Modal Player */}
      {activeModalProject && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveModalProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeModalProject.title}
        >
          <div
            className="w-full max-w-4xl bg-neutral-950 border border-neutral-800 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800 font-mono text-xs uppercase bg-neutral-900">
              <div className="flex items-center gap-2 truncate pr-4 text-neutral-300">
                <span className="text-white font-bold">{activeModalProject.number}</span>
                <span>/</span>
                <span className="truncate">{activeModalProject.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                className="p-1.5 text-neutral-400 hover:text-white transition-colors border border-neutral-700 bg-neutral-800"
                aria-label="Close video player"
              >
                <X size={18} />
              </button>
            </div>

            {/* Video Container (Strict 16:9 Aspect Ratio) */}
            <div className="relative aspect-video w-full bg-black flex items-center justify-center">
              {modalLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10 text-neutral-400 font-mono text-xs">
                  Loading video player...
                </div>
              )}
              <iframe
                src={`https://www.youtube.com/embed/${activeModalProject.videoId}?autoplay=1&rel=0&modestbranding=1&enablejsapi=1`}
                title={activeModalProject.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                onLoad={() => setModalLoading(false)}
              />
            </div>

            {/* Modal Bottom Metadata */}
            <div className="p-4 sm:p-6 border-t border-neutral-800 bg-neutral-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs">
              <div>
                <span className="text-neutral-500 block uppercase text-[10px]">Client / Format</span>
                <span className="text-neutral-300 font-sans font-medium">{activeModalProject.client} — {activeModalProject.category}</span>
              </div>
              <div>
                <span className="text-neutral-500 block uppercase text-[10px]">Production Software</span>
                <span className="text-neutral-300">{activeModalProject.tools.join(" · ")}</span>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${activeModalProject.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-neutral-700 text-neutral-300 hover:text-white uppercase tracking-wider text-[11px]"
              >
                <span>Open in YouTube</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
