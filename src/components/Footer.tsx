import { ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-black py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-neutral-900 font-mono text-xs">
          <div>
            <span className="font-display font-bold text-base text-white uppercase block">
              Manikandan Senthil
            </span>
            <span className="text-neutral-500 uppercase text-[11px] mt-0.5 block">
              Video Editor & Visual Storyteller
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-neutral-400 uppercase text-xs font-mono">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#showreel" className="hover:text-white transition-colors">Showreel</a>
            <a href="#work" className="hover:text-white transition-colors">Work</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3 py-2 border border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors uppercase text-xs font-mono"
            title="Scroll to top"
          >
            <span>Top</span>
            <ArrowUp size={14} />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 font-mono text-[11px] text-neutral-500">
          <div>
            © {new Date().getFullYear()} Manikandan Senthil. All rights reserved.
          </div>
          <div>
            Swiss Editorial & Web Brutalism.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
