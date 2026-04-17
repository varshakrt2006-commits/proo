import { motion } from "framer-motion";
import { Monitor, Server, Wrench, CheckCircle2 } from "lucide-react";

export default function SkillsSection({ skills }: { skills?: any }) {
  // Use passed dynamic skills, or fallback to default categorized mock
  const fallbackSkills = {
    "Frontend": [
      { name: "HTML & CSS" },
      { name: "JavaScript" },
      { name: "React" }
    ],
    "Backend": [
      { name: "Python" },
      { name: "Java" },
      { name: "SQL Database" }
    ],
    "Tools": [
      { name: "Git & GitHub" },
      { name: "Figma" },
      { name: "VS Code" }
    ]
  };

  const currentSkills = skills && Object.keys(skills).length > 0 ? skills : fallbackSkills;

  return (
    <section id="skills" className="px-6 py-24 relative overflow-hidden">
      <div className="mx-auto max-w-5xl relative z-10">
        <div className="absolute top-[30%] -right-[10%] w-[400px] h-[400px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl font-bold text-foreground sm:text-4xl"
        >
          Skills
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 64 }}
          viewport={{ once: true }}
          className="mt-3 h-1 rounded-full bg-primary"
        />

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {['Frontend', 'Backend', 'Tools'].map((category, ci) => {
            const items = currentSkills[category] || [];
            if (items.length === 0) return null;

            const Icon = category === 'Frontend' ? Monitor : category === 'Backend' ? Server : Wrench;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.1 }}
                className="rounded-3xl border border-white/5 bg-white/5 backdrop-blur-xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(var(--primary),0.1)] hover:border-white/10 hover:bg-white/10 flex flex-col"
              >
                <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-6">
                  <div className="rounded-xl bg-primary/10 p-3 text-primary shadow-sm">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    {category}
                  </h3>
                </div>
                
                <ul className="space-y-4 flex-1">
                  {items.map((skill: any, i: number) => {
                    // Support both object {name, level} and just string arrays
                    const skillName = typeof skill === 'object' ? skill.name : skill;

                    return (
                      <motion.li 
                        key={skillName}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: ci * 0.1 + i * 0.1 }}
                        className="flex items-center gap-3 text-sm font-medium text-foreground/90 bg-white/5 p-3 rounded-xl border border-white/5 transition-all hover:bg-primary/10 hover:border-primary/20 hover:-translate-y-0.5"
                      >
                        <CheckCircle2 size={16} className="text-primary" />
                        {skillName}
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
