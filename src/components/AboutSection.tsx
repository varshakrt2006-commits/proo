import { motion } from "framer-motion";
import { Code2, Palette, Smartphone } from "lucide-react";

const highlights = [
  { icon: Code2, label: "Clean Code", desc: "Writing efficient & maintainable code" },
  { icon: Palette, label: "UI Design", desc: "Crafting intuitive user interfaces" },
  { icon: Smartphone, label: "App Dev", desc: "Building cross-platform applications" },
];

export default function AboutSection({ profile }: { profile?: any }) {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-5xl relative z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl font-bold text-foreground sm:text-4xl"
        >
          About Me
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 64 }}
          viewport={{ once: true }}
          className="mt-3 h-1 rounded-full bg-primary"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground whitespace-pre-wrap"
        >
          {profile?.about || "I am a passionate BCA student with a strong interest in building real-world applications."}
        </motion.p>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {highlights.map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(var(--primary),0.1)] hover:border-white/10 hover:bg-white/10"
            >
              <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3.5 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-[0_0_20px_rgba(var(--primary),0.4)]">
                <h.icon size={24} />
              </div>
              <h3 className="font-heading text-base font-semibold text-foreground">
                {h.label}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
