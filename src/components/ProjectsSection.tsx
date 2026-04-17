import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function ProjectsSection({ projects }: { projects?: any }) {
  // Handle both array and object formats from Firebase
  let projectList: any[] = [];
  
  if (Array.isArray(projects)) {
    // If it's an array, use it directly
    projectList = projects;
  } else if (projects && Object.keys(projects).length > 0) {
    // If it's an object, convert to array
    projectList = Object.values(projects);
  } else {
    // Fallback projects
    projectList = [
      {
        title: "Your First Project",
        description: "Update this in the admin dashboard with your actual projects.",
        link: "https://github.com",
        tags: ["React", "Firebase"]
      }
    ];
  }

  return (
    <section id="projects" className="relative overflow-hidden px-6 py-24 bg-background">
      <div className="mx-auto max-w-5xl relative z-10">
        <div className="absolute bottom-[10%] left-[20%] w-[500px] h-[500px] bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl font-bold text-foreground sm:text-4xl"
        >
          Projects
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 64 }}
          viewport={{ once: true }}
          className="mt-3 h-1 rounded-full bg-primary"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {projectList.map((p: any, idx: number) => (
            <motion.div
              key={p.id || `project-${idx}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + (idx * 0.1) }}
              className="group overflow-hidden rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(var(--primary),0.1)] hover:bg-white/10 hover:border-white/10"
            >
              {p.image && (
                <div className="overflow-hidden h-40 bg-white/5">
                  <img 
                    src={p.image} 
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="h-2 bg-gradient-to-r from-primary/80 to-secondary/80 transition-all group-hover:h-3" />
              <div className="p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {p.description}
                    </p>
                  </div>
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 rounded-xl border border-white/10 bg-white/5 p-2 text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:scale-110 hover:-rotate-12 shadow-sm"
                      aria-label="View project"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {(p.tags || []).map((t: string) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-primary shadow-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {projectList.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center p-12 rounded-2xl border border-white/5 bg-white/5"
          >
            <p className="text-muted-foreground">No projects added yet. Visit the admin dashboard to add your projects!</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
