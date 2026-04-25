import { SectionHeader } from "./SectionHeader";
import j1 from "@/assets/journal-1.jpg";
import j2 from "@/assets/journal-2.jpg";
import j3 from "@/assets/journal-3.jpg";
import j4 from "@/assets/journal-4.jpg";

const entries = [
  { title: "Building a reusable component system", img: j1, read: "5 min read", date: "Mar 2026" },
  { title: "Why Tailwind tokens beat ad-hoc styles", img: j2, read: "4 min read", date: "Feb 2026" },
  { title: "Translating Figma to clean React code", img: j3, read: "6 min read", date: "Jan 2026" },
  { title: "Lessons from my first React dashboard", img: j4, read: "3 min read", date: "Dec 2025" },
];

export function Journal() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Journal"
          title="Recent"
          italic="thoughts"
          subtext="Notes on building UIs, learning React, and crafting the developer journey."
          cta={
            <a
              href="#contact"
              className="hidden md:inline-flex group relative rounded-full self-start"
            >
              <span className="absolute -inset-[2px] rounded-full opacity-0 group-hover:opacity-100 accent-gradient-animated transition-opacity" />
              <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-bg px-5 py-2.5 text-sm text-text-primary">
                View all <span>→</span>
              </span>
            </a>
          }
        />

        <div className="flex flex-col gap-4">
          {entries.map((e) => (
            <a
              key={e.title}
              href="#"
              className="group flex items-center gap-4 sm:gap-6 p-4 bg-surface/30 hover:bg-surface border border-stroke rounded-[40px] sm:rounded-full transition-colors"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden flex-shrink-0">
                <img
                  src={e.img}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base sm:text-lg text-text-primary truncate">{e.title}</h3>
                <p className="text-xs text-muted mt-1">
                  {e.read} · {e.date}
                </p>
              </div>
              <span className="hidden sm:inline-flex text-muted group-hover:text-text-primary transition-colors pr-4">
                →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
