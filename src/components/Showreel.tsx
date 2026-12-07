import { useState } from "react";
import { Play, RotateCcw, ExternalLink } from "lucide-react";

interface ShowreelItem {
  id: string;
  title: string;
  category: string;
  videoId: string;
  thumbnail: string;
  client: string;
  summary: string;
}

const showreelItems: ShowreelItem[] = [
  {
    id: "reel-1",
    title: "UI Animation & Tech Explainer",
    category: "Featured Edit",
    videoId: "vwt3JXfPd1U",
    thumbnail: "https://res.cloudinary.com/dzjfcasrl/image/upload/v1764184443/vwt3JXfPd1U-HD_wtssyd.jpg",
    client: "Thoufiq M",
    summary: "High-retention software breakdown featuring synced motion typography, sound design, and screen animations.",
  },
  {
    id: "reel-2",
    title: "Fast-Paced Creator Storytelling",
    category: "Pacing & Retention",
    videoId: "0Srv1e7fxv4",
    thumbnail: "https://res.cloudinary.com/dzjfcasrl/image/upload/v1764184988/0Srv1e7fxv4-HD_du6piy.jpg",
    client: "Independent Creator",
    summary: "Surgical jump cuts, zoom emphasis, and rhythmic sound effects for creator storytelling.",
  },
  {
    id: "reel-3",
    title: "Tech Narrative & AI Breakdown",
    category: "Product Breakdown",
    videoId: "cl9Zw55DVro",
    thumbnail: "https://res.cloudinary.com/dzjfcasrl/image/upload/v1764184770/cl9Zw55DVro-HD_t58epr.jpg",
    client: "Thoufiq M",
    summary: "Modern visual assets, lower thirds, and B-roll transitions for educational video content.",
  },
];

const Showreel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [imgError, setImgError] = useState(false);

  const current = showreelItems[activeIndex];
  const youtubeUrl = `https://www.youtube.com/embed/${current.videoId}?autoplay=1&rel=0&modestbranding=1&enablejsapi=1`;
  const directLink = `https://www.youtube.com/watch?v=${current.videoId}`;

  const handleSelectReel = (index: number) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
      setIsPlaying(false);
      setIsLoading(false);
      setImgError(false);
    }
  };

  const handleStartPlay = () => {
    setIsLoading(true);
    setIsPlaying(true);
  };

  return (
    <section id="showreel" className="border-b border-border bg-neutral-950 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-8 border-b border-neutral-800">
          <div>
            <div className="font-mono text-xs text-neutral-400 uppercase tracking-widest mb-1">
              SHOWREEL
            </div>
            <h2 className="editorial-title text-4xl sm:text-6xl font-bold tracking-tight text-foreground">
              Featured Editing Reel
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-400 max-w-sm">
            Curated cut reel demonstrating technical timing, retention rhythm, and audio-visual synchronization.
          </div>
        </div>

        {/* Video Player Frame */}
        <div className="border border-neutral-800 bg-black">
          {/* Top Video Header Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-900 border-b border-neutral-800 font-mono text-xs text-neutral-300">
            <div className="flex items-center gap-3 truncate pr-4">
              <span className="text-white font-semibold">{current.title}</span>
              <span className="text-neutral-500 hidden sm:inline">|</span>
              <span className="text-neutral-400 hidden sm:inline">Client: {current.client}</span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {isPlaying && (
                <button
                  type="button"
                  onClick={() => setIsPlaying(false)}
                  className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-neutral-400 hover:text-white"
                  title="Return to poster preview"
                >
                  <RotateCcw size={12} />
                  <span>Reset View</span>
                </button>
              )}
              <a
                href={directLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-neutral-400 hover:text-white"
                title="Watch directly on YouTube"
              >
                <span>YouTube</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* Video Container (Strict 16:9 Aspect Ratio) */}
          <div className="relative aspect-video w-full bg-neutral-950 overflow-hidden flex items-center justify-center">
            {isPlaying ? (
              <>
                {isLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10 text-neutral-400 font-mono text-xs">
                    Loading video stream...
                  </div>
                )}
                <iframe
                  src={youtubeUrl}
                  title={current.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  onLoad={() => setIsLoading(false)}
                />
              </>
            ) : (
              <div
                className="relative w-full h-full group cursor-pointer"
                onClick={handleStartPlay}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleStartPlay();
                  }
                }}
                aria-label={`Play ${current.title}`}
              >
                {imgError ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-neutral-900 text-neutral-400 p-6 text-center font-mono text-xs">
                    <span className="font-semibold text-white mb-2">{current.title}</span>
                    <span>Click anywhere to stream video</span>
                  </div>
                ) : (
                  <img
                    src={current.thumbnail}
                    alt={current.title}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-90"
                    loading="lazy"
                  />
                )}

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/40" />

                {/* Center Play Button */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-foreground text-background flex items-center justify-center group-hover:scale-105 transition-transform duration-200 border-2 border-foreground shadow-2xl">
                    <Play size={32} className="fill-current translate-x-0.5" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest text-neutral-200 bg-black/80 px-3.5 py-1.5 border border-neutral-700">
                    Watch Reel
                  </span>
                </div>

                {/* Bottom Bar Info */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                  <span className="inline-block font-mono text-[11px] uppercase tracking-wider text-neutral-300 mb-1">
                    {current.category}
                  </span>
                  <h3 className="text-xl sm:text-3xl font-display font-bold text-white tracking-tight">
                    {current.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 mt-1 max-w-2xl line-clamp-2">
                    {current.summary}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Highlight Selection Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-800 border-t border-neutral-800 bg-neutral-950">
            {showreelItems.map((item, index) => {
              const isCurrent = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectReel(index)}
                  className={`p-4 text-left transition-colors flex flex-col justify-between group ${
                    isCurrent
                      ? "bg-neutral-900 border-l-2 md:border-l-0 md:border-t-2 border-foreground"
                      : "hover:bg-neutral-900/60"
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 group-hover:text-neutral-200">
                      REEL 0{index + 1}
                    </span>
                    {isCurrent && (
                      <span className="font-mono text-[10px] uppercase text-emerald-400 font-semibold">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <div className="font-display font-medium text-sm sm:text-base text-foreground line-clamp-1">
                    {item.title}
                  </div>
                  <div className="font-mono text-[11px] text-neutral-400 mt-1">
                    Client: {item.client}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Showreel;
