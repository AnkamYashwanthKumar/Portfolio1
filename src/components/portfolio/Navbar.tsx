import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Resume", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
      <div
        className={`inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface/80 px-2 py-2 transition-shadow ${
          scrolled ? "shadow-md shadow-black/40" : ""
        }`}
      >
        {/* Logo */}
        <a href="#home" className="group relative w-9 h-9 rounded-full p-[1.5px] transition-transform hover:scale-110">
          <span className="absolute inset-0 rounded-full accent-gradient-animated" />
          <span className="relative flex items-center justify-center w-full h-full rounded-full bg-bg font-display italic text-[13px] text-text-primary">
            AY
          </span>
        </a>

        <div className="hidden sm:block w-px h-5 bg-stroke mx-1" />

        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            onClick={() => setActive(l.label)}
            className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors ${
              active === l.label
                ? "text-text-primary bg-stroke/50"
                : "text-muted hover:text-text-primary hover:bg-stroke/50"
            }`}
          >
            {l.label}
          </a>
        ))}

        <div className="hidden sm:block w-px h-5 bg-stroke mx-1" />

        <a href="#contact" className="group relative inline-flex items-center rounded-full">
          <span className="absolute -inset-[2px] rounded-full opacity-0 group-hover:opacity-100 accent-gradient-animated transition-opacity" />
          <span className="relative inline-flex items-center gap-1 rounded-full bg-surface backdrop-blur-md text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 text-text-primary">
            Say hi <span className="text-[10px]">↗</span>
          </span>
        </a>
      </div>
    </nav>
  );
}
