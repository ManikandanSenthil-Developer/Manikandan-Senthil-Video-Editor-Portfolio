import { Play, ArrowDownRight } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative border-b border-border bg-background pt-14 pb-16 sm:pt-24 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Minimal Status */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-border font-mono text-xs text-neutral-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-foreground inline-block"></span>
            <span className="text-foreground">VIDEO EDITOR & VISUAL STORYTELLER</span>
          </div>
          <div>REMOTE & ON-SITE</div>
        </div>

        {/* Hero Title */}
        <div className="space-y-6">
          <h1 className="editorial-title text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-foreground">
            Precision cuts.<br />
            <span className="text-neutral-500 hover:text-neutral-300 transition-colors">
              Cinematic pace.
            </span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 lg:pt-8 items-end">
            <div className="lg:col-span-8">
              <p className="text-lg sm:text-2xl text-neutral-300 font-light leading-relaxed max-w-3xl">
                I'm <strong className="text-foreground font-semibold">Manikandan Senthil</strong>. I edit video for creators, tech educators, and digital brands — focusing on surgical pacing, motion typography, and sound design to keep audiences watching.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <a
                href="#showreel"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-foreground text-background font-mono text-xs uppercase tracking-wider font-semibold hover:bg-neutral-200 transition-colors w-full sm:w-auto"
              >
                <Play size={14} className="fill-current" />
                <span>Watch Showreel</span>
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-transparent text-foreground font-mono text-xs uppercase tracking-wider hover:bg-neutral-900 transition-colors border border-border w-full sm:w-auto"
              >
                <span>View Work</span>
                <ArrowDownRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Focused Metadata Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-8 border-t border-border font-mono text-xs">
          <div>
            <span className="text-neutral-500 uppercase block mb-1">Discipline</span>
            <span className="text-neutral-200">Video Editing & Motion</span>
          </div>
          <div>
            <span className="text-neutral-500 uppercase block mb-1">Primary Tools</span>
            <span className="text-neutral-200">Premiere Pro · After Effects · DaVinci</span>
          </div>
          <div>
            <span className="text-neutral-500 uppercase block mb-1">Focus Areas</span>
            <span className="text-neutral-200">Tech Explainer · Creator Edits</span>
          </div>
          <div>
            <span className="text-neutral-500 uppercase block mb-1">Location</span>
            <span className="text-neutral-200">India · Available Globally</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
