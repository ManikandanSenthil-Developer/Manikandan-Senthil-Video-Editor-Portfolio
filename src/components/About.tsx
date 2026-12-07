const tools = [
  {
    name: "Adobe Premiere Pro",
    role: "Primary NLE",
    detail: "High-velocity timeline cutting, multi-cam synchronization, narrative assembly, and precision pacing.",
  },
  {
    name: "Adobe After Effects",
    role: "Motion Graphics & VFX",
    detail: "Kinetic typography, screen animations, tracking callouts, visual punctuation, and UI motion breakdowns.",
  },
  {
    name: "DaVinci Resolve",
    role: "Color Grading & Finishing",
    detail: "Rec.709 color balance, skin tone correction, contrast curve grading, and shot matching across varied lighting.",
  },
  {
    name: "Adobe Photoshop",
    role: "Visual Assets & Compositing",
    detail: "Asset prep, subject isolation, clean plate creation, and custom graphical assets integrated into timelines.",
  },
];

const timeline = [
  {
    year: "2025",
    title: "Freelance Video Editor",
    collaborator: "Hareesh Rajendren",
    scope: "Tech video editing, dynamic motion overlays, and audience retention pacing.",
  },
  {
    year: "2024",
    title: "Freelance Video Editor",
    collaborator: "Naresh Speaks",
    scope: "YouTube series editing, storytelling pacing, narrative continuity, and episodic audio-visual finishing.",
  },
  {
    year: "2023",
    title: "Video Editor",
    collaborator: "Thoufiq M",
    scope: "Software walkthroughs, UI motion explainer videos, AI product deep-dives, and technical tutorials.",
  },
];

const principles = [
  {
    title: "Retention-Engineered Pacing",
    description: "Cutting dead air, alternating shot framing, and matching visual cadence to speech to maintain viewer engagement throughout long-form content.",
  },
  {
    title: "Motion Typography & UI Callouts",
    description: "Translating abstract technical processes and user interfaces into legible kinetic overlays that make concepts intuitive at first glance.",
  },
  {
    title: "Auditory Punctuation",
    description: "Balanced sound effects, micro-whooshes, UI feedback clicks, and dynamic background mixing that reinforce narrative momentum.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 sm:py-28 border-b border-border bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-12 border-b border-neutral-800">
          <div>
            <div className="font-mono text-xs text-neutral-400 uppercase tracking-widest mb-1">
              ABOUT
            </div>
            <h2 className="editorial-title text-4xl sm:text-6xl font-bold tracking-tight text-foreground">
              Background & Stack
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-400 max-w-sm">
            2+ years editing for content creators and technical educators with a remote production workflow.
          </div>
        </div>

        {/* Intro & Principles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-neutral-800">
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground tracking-tight leading-snug">
              Every cut is structured to maintain viewer attention and clarify the narrative.
            </h3>
            <p className="text-neutral-300 font-sans leading-relaxed text-base">
              I am Manikandan Senthil, an independent video editor with over two years of experience crafting high-retention video edits for digital creators and educational channels.
            </p>
            <p className="text-neutral-400 font-sans leading-relaxed text-sm">
              My approach prioritizes tight editorial pacing, intentional audio design, and custom motion graphics over generic templates or decorative filler. Every transition and zoom is designed to advance the story.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {principles.map((p, i) => (
              <div
                key={p.title}
                className="p-6 border border-neutral-800 bg-black flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-xs text-neutral-500 mb-4">
                    METHOD 0{i + 1}
                  </div>
                  <h4 className="font-display font-bold text-lg text-foreground mb-3">
                    {p.title}
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools and Experience Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-16">

          {/* Tools Grid */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display text-2xl font-bold text-foreground">
              Production Software
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tools.map((t) => (
                <div
                  key={t.name}
                  className="p-5 border border-neutral-800 bg-black flex flex-col justify-between"
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase text-neutral-400 mb-1">
                      {t.role}
                    </div>
                    <h4 className="font-display text-lg font-bold text-foreground">
                      {t.name}
                    </h4>
                    <p className="text-xs text-neutral-400 mt-2 font-sans leading-relaxed">
                      {t.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Collaborations Timeline */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display text-2xl font-bold text-foreground">
              Client Collaborations
            </h3>

            <div className="divide-y divide-neutral-800 border-y border-neutral-800">
              {timeline.map((item, idx) => (
                <div key={idx} className="py-4 space-y-1">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-white font-medium">{item.collaborator}</span>
                    <span className="text-neutral-500">{item.year}</span>
                  </div>
                  <div className="text-sm font-semibold text-neutral-300">
                    {item.title}
                  </div>
                  <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                    {item.scope}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
