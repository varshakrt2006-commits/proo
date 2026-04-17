import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function EducationSection() {
  return (
    <section id="education" className="bg-card px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl font-bold text-foreground sm:text-4xl"
        >
          Education
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 64 }}
          viewport={{ once: true }}
          className="mt-3 h-1 rounded-full bg-primary"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="group mt-12 flex items-start gap-5 rounded-xl border border-border bg-background p-6 transition-shadow hover:shadow-lg hover:shadow-primary/5"
        >
          <div className="flex-shrink-0 rounded-lg bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <GraduationCap size={28} />
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Bachelor of Computer Applications (BCA)
            </h3>
            <p className="mt-1 text-sm font-medium text-primary">
              Currently Pursuing
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Studying core computer science subjects including programming,
              databases, software engineering, and application development.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
