import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import e1 from "@/assets/expl-1.jpg";
import e2 from "@/assets/expl-2.jpg";
import e3 from "@/assets/expl-3.jpg";
import e4 from "@/assets/expl-4.jpg";
import e5 from "@/assets/expl-5.jpg";
import e6 from "@/assets/expl-6.jpg";

gsap.registerPlugin(ScrollTrigger);

const left = [e1, e3, e5];
const right = [e2, e4, e6];

export function Explorations() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: contentRef.current,
        pinSpacing: false,
      });

      gsap.to(leftRef.current, {
        yPercent: -25,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
      gsap.to(rightRef.current, {
        yPercent: -45,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[300vh] bg-bg overflow-hidden"
    >
      <div
        ref={contentRef}
        className="h-screen w-full flex items-center justify-center px-6 z-10 relative"
      >
        <div className="text-center max-w-2xl">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Explorations</span>
            <span className="w-8 h-px bg-stroke" />
          </div>
          <h2 className="text-5xl md:text-7xl font-display tracking-tight text-text-primary">
            Visual <span className="italic">playground</span>
          </h2>
          <p className="mt-5 text-sm md:text-base text-muted max-w-md mx-auto">
            Side experiments — UI motifs, motion studies, and visuals I create between projects.
          </p>
          <a
            href="#"
            className="mt-8 group relative inline-flex rounded-full"
          >
            <span className="absolute -inset-[2px] rounded-full opacity-0 group-hover:opacity-100 accent-gradient-animated transition-opacity" />
            <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-bg px-5 py-2.5 text-sm text-text-primary">
              See on Dribbble <span>↗</span>
            </span>
          </a>
        </div>
      </div>

      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-2 gap-12 md:gap-40 pt-[20vh]">
          <div ref={leftRef} className="flex flex-col gap-16 md:gap-32 pt-0">
            {left.map((src, i) => (
              <div
                key={i}
                className="aspect-square max-w-[320px] w-full bg-surface border border-stroke rounded-2xl overflow-hidden pointer-events-auto"
                style={{ transform: `rotate(${i % 2 === 0 ? -3 : 2}deg)` }}
              >
                <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div ref={rightRef} className="flex flex-col gap-16 md:gap-32 pt-[15vh] ml-auto">
            {right.map((src, i) => (
              <div
                key={i}
                className="aspect-square max-w-[320px] w-full bg-surface border border-stroke rounded-2xl overflow-hidden pointer-events-auto ml-auto"
                style={{ transform: `rotate(${i % 2 === 0 ? 3 : -2}deg)` }}
              >
                <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
