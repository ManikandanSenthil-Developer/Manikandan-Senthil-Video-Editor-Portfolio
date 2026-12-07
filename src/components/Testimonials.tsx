const testimonials = [
  {
    name: "Mohammed Thoufiq",
    role: "YouTube Creator & UI/UX Designer",
    focus: "Tech Breakdown & Software Explainer Series",
    feedback:
      "Absolutely phenomenal work. The editing is smooth, creative, and reliably delivers on narrative pace. The final videos consistently capture our channel's aesthetic and keep viewers engaged.",
  },
  {
    name: "Hareesh Rajendren",
    role: "YouTube Creator",
    focus: "Tech Video Content & Retention Editing",
    feedback:
      "Incredible attention to detail and storytelling ability. The video not only looks thoroughly professional, but more importantly, keeps the audience retention curve steady from start to finish.",
  },
  {
    name: "Naresh Speaks",
    role: "Content Creator",
    focus: "Episodic YouTube Series",
    feedback:
      "Professional, creative, and dependable on delivery schedules. His editing elevated my content to a whole new level of polish and visual momentum.",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 sm:py-28 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-12 border-b border-border">
          <div>
            <div className="font-mono text-xs text-neutral-400 uppercase tracking-widest mb-1">
              ENDORSEMENTS
            </div>
            <h2 className="editorial-title text-4xl sm:text-6xl font-bold tracking-tight text-foreground">
              Creator Feedback
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-400 max-w-sm">
            Direct feedback from YouTube creators and collaborator channels.
          </div>
        </div>

        {/* 3-Column Editorial Quotes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={t.name}
              className="border border-border bg-neutral-950 p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-xs text-neutral-500 pb-4 mb-6 border-b border-border">
                  FEEDBACK 0{idx + 1}
                </div>

                <blockquote className="text-foreground text-base sm:text-lg font-sans leading-relaxed">
                  "{t.feedback}"
                </blockquote>
              </div>

              <div className="pt-6 mt-8 border-t border-border">
                <div className="font-display font-bold text-lg text-foreground">
                  {t.name}
                </div>
                <div className="text-xs font-mono text-neutral-400 uppercase mt-0.5">
                  {t.role}
                </div>
                <div className="text-[11px] font-mono text-neutral-400 mt-1">
                  Scope: {t.focus}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
