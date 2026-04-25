import { motion } from "framer-motion";

const stats = [
  { value: "2+", label: "Years Coding" },
  { value: "10+", label: "Projects Done" },
  { value: "100%", label: "Curiosity" },
];

export function Stats() {
  return (
    <section className="bg-bg py-16 md:py-24 border-t border-stroke">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-center md:text-left"
          >
            <div className="text-6xl md:text-7xl font-display italic text-text-primary mb-2">
              {s.value}
            </div>
            <div className="text-xs text-muted uppercase tracking-[0.3em]">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
