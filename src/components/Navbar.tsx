import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import logoImg from "@/assets/Header-logo.png";
import { Menu, X, ArrowRight } from "lucide-react";

const sections = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Who It's For", href: "#who-its-for" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

function smoothScroll(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    setTimeout(() => smoothScroll(href), 50);
  };

  return (
    <nav className="sticky top-0 left-0 right-0 z-50 glass-strong">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex items-center group">
            <img src={logoImg} alt="VizeEst" className="h-7 transition-transform duration-300 group-hover:scale-105" />
          </a>

          <div className="hidden md:flex items-center gap-1">
            {sections.map((s) => (
              <button
                key={s.href}
                onClick={() => handleNav(s.href)}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium transition-colors duration-300 text-muted-foreground hover:text-foreground",
                  "after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:bg-gradient-primary after:transition-all after:duration-300 after:w-0 hover:after:w-6"
                )}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="border-border hover:bg-muted"
              onClick={() => handleNav("#contact")}
            >
              Book Demo
            </Button>
            <Button
              size="sm"
              className="bg-gradient-primary text-primary-foreground hover:opacity-90"
              onClick={() => window.open("https://portal.vizeest.com/", "_blank")}
            >
              Get Started Free
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-foreground p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass-strong border-t border-border animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {sections.map((s) => (
              <button
                key={s.href}
                onClick={() => handleNav(s.href)}
                className="w-full text-left block px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors duration-200"
              >
                {s.label}
              </button>
            ))}
            <div className="pt-4 mt-4 border-t border-border space-y-2">
              <Button
                variant="outline"
                className="w-full justify-center"
                onClick={() => handleNav("#contact")}
              >
                Book Demo
              </Button>
              <Button
                className="w-full justify-center bg-gradient-primary text-primary-foreground hover:opacity-90"
                onClick={() => window.open("https://portal.vizeest.com/", "_blank")}
              >
                Get Started Free
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
