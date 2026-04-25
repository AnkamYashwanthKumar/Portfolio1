import { useEffect, useRef } from "react";
import Hls from "hls.js";
import gsap from "gsap";

const VIDEO_SRC = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

const socials = [
  { label: "Twitter", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Dribbble", href: "#" },
  { label: "GitHub", href: "#" },
];

export function Contact() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(VIDEO_SRC);
      hls.attachMedia(video);
      return () => hls.destroy();
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = VIDEO_SRC;
    }
  }, []);

  useEffect(() => {
    if (!marqueeRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  const phrase = "BUILDING THE FUTURE • ";

  return (
    <section id="contact" className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1] opacity-40"
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 overflow-hidden mb-16 md:mb-20">
        <div ref={marqueeRef} className="flex whitespace-nowrap">
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="text-6xl md:text-8xl font-display italic text-text-primary/90 px-2"
            >
              {phrase}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="w-8 h-px bg-stroke" />
          <span className="text-xs text-muted uppercase tracking-[0.3em]">Get in touch</span>
          <span className="w-8 h-px bg-stroke" />
        </div>
        <h2 className="text-5xl md:text-7xl font-display italic text-text-primary mb-8">
          Let's build something.
        </h2>

        <a
          href="mailto:ankamyashwanthkumar@gmail.com"
          className="group relative inline-flex rounded-full hover:scale-105 transition-transform"
        >
          <span className="absolute -inset-[2px] rounded-full opacity-0 group-hover:opacity-100 accent-gradient-animated transition-opacity" />
          <span className="relative rounded-full bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary text-sm md:text-base px-8 py-4 transition-colors">
            ankamyashwanthkumar@gmail.com
          </span>
        </a>

        <div className="mt-6 text-sm text-muted">
          Hyderabad, India · +91 78158 74620
        </div>
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 mt-20 md:mt-28 pt-8 border-t border-stroke flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 text-sm text-muted">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          Available for projects
        </div>
        <div className="flex gap-6">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="text-sm text-muted hover:text-text-primary transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
        <div className="text-xs text-muted">© 2026 Ankam Yashwanth</div>
      </div>
    </section>
  );
}
