import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "#home", label: "HOME" },
    { href: "#showreel", label: "SHOWREEL" },
    { href: "#work", label: "WORK" },
    { href: "#about", label: "ABOUT" },
    { href: "#contact", label: "CONTACT" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand */}
          <a
            href="#home"
            className="font-display font-bold text-lg sm:text-xl tracking-tight uppercase hover:opacity-80 transition-opacity"
          >
            MANIKANDAN SENTHIL
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-widest">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-neutral-400 hover:text-foreground transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Contact Direct Trigger */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className="text-xs font-mono uppercase tracking-wider px-4 py-2 border border-border hover:border-foreground hover:bg-foreground hover:text-background transition-all"
            >
              Get In Touch
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2 text-neutral-300 hover:text-foreground border border-neutral-800"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-5 space-y-3">
          <nav className="flex flex-col space-y-2 font-mono text-sm tracking-wider">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2.5 text-neutral-300 hover:text-white border-b border-neutral-900 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <a
              href="#contact"
              className="w-full block text-center bg-foreground text-background py-3 font-mono text-xs uppercase tracking-wider font-semibold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get In Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
