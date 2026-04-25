import { SectionHeader } from "./SectionHeader";
import workAuto from "@/assets/work-automotive.jpg";
import workArch from "@/assets/work-architecture.jpg";
import workPortrait from "@/assets/work-portrait.jpg";
import workBrand from "@/assets/work-brand.jpg";

const projects = [
  {
    title: "Student Dashboard UI",
    desc: "Responsive React dashboard with grid/list toggle and reusable components.",
    img: workArch,
    span: "md:col-span-7",
    aspect: "aspect-[16/10]",
  },
  {
    title: "To-Do Application",
    desc: "Dynamic JS task manager — add, delete, real-time updates.",
    img: workAuto,
    span: "md:col-span-5",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Component Library",
    desc: "Coming soon — a set of reusable React + Tailwind UI primitives.",
    img: workPortrait,
    span: "md:col-span-5",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Portfolio v2",
    desc: "Coming soon — motion-driven personal site experiments.",
    img: workBrand,
    span: "md:col-span-7",
    aspect: "aspect-[16/10]",
  },
];

const halftone = {
  backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
  backgroundSize: "4px 4px",
};

export function Works() {
  return (
    <section id="work" className="bg-bg py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured"
          italic="projects"
          subtext="A selection of projects I've built — from concept to launch."
          cta={
            <a
              href="#contact"
              className="hidden md:inline-flex group relative rounded-full self-start"
            >
              <span className="absolute -inset-[2px] rounded-full opacity-0 group-hover:opacity-100 accent-gradient-animated transition-opacity" />
              <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-bg px-5 py-2.5 text-sm text-text-primary">
                View all work <span>→</span>
              </span>
            </a>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {projects.map((p) => (
            <div
              key={p.title}
              className={`group relative ${p.span} ${p.aspect} bg-surface border border-stroke rounded-3xl overflow-hidden cursor-pointer`}
            >
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none"
                style={halftone}
              />
              <div className="absolute inset-0 bg-bg/70 opacity-0 group-hover:opacity-100 backdrop-blur-lg transition-opacity duration-500 flex items-center justify-center">
                <div className="relative">
                  <span className="absolute -inset-[2px] rounded-full accent-gradient-animated" />
                  <span className="relative inline-flex items-center gap-2 rounded-full bg-white text-bg px-5 py-2 text-sm">
                    View — <span className="font-display italic">{p.title}</span>
                  </span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
                <h3 className="text-lg md:text-xl font-display italic text-text-primary">
                  {p.title}
                </h3>
                <p className="text-xs text-muted mt-1 max-w-sm">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
