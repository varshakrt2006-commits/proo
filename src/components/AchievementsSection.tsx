import { motion } from "framer-motion";
import { Trophy, Star } from "lucide-react";

export default function AchievementsSection({ achievements }: { achievements?: any }) {
  // Handle both array and object formats
  let achievementsList: any[] = [];
  
  if (Array.isArray(achievements)) {
    achievementsList = achievements;
  } else if (achievements && typeof achievements === 'object') {
    achievementsList = Object.values(achievements).filter((a: any) => a);
  }

  if (achievementsList.length === 0) {
    return null; // Don't render if no achievements
  }

  return (
    <section id="achievements" className="px-6 py-24 relative overflow-hidden">
      <div className="mx-auto max-w-5xl relative z-10">
        <div className="absolute top-[30%] -right-[10%] w-[400px] h-[400px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl font-bold text-foreground sm:text-4xl"
        >
          Achievements & Awards
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 64 }}
          viewport={{ once: true }}
          className="mt-3 h-1 rounded-full bg-primary"
        />

        <div className="mt-12 space-y-4">
          {achievementsList.map((achievement: any, idx: number) => (
            <motion.div
              key={achievement.id || `achievement-${idx}`}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group flex gap-5 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(var(--primary),0.1)] hover:bg-white/10 hover:border-white/10"
            >
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110">
                  <Trophy size={24} />
                </div>
              </div>
              
              <div className="flex-grow">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {achievement.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {achievement.description}
                </p>
                {achievement.date && (
                  <p className="mt-2 text-xs font-medium text-primary">
                    {achievement.date}
                  </p>
                )}
              </div>

              <div className="flex-shrink-0">
                <Star size={20} className="text-primary/50 group-hover:text-primary transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
