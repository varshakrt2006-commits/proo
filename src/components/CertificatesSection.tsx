import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

export default function CertificatesSection({ certificates }: { certificates?: any }) {
  // Handle both array and object formats
  let certificatesList: any[] = [];
  
  if (Array.isArray(certificates)) {
    certificatesList = certificates;
  } else if (certificates && typeof certificates === 'object') {
    certificatesList = Object.values(certificates).filter((c: any) => c);
  }

  if (certificatesList.length === 0) {
    return null; // Don't render if no certificates
  }

  return (
    <section id="certificates" className="px-6 py-24 relative overflow-hidden">
      <div className="mx-auto max-w-5xl relative z-10">
        <div className="absolute top-[10%] -left-[10%] w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl font-bold text-foreground sm:text-4xl"
        >
          Certifications
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 64 }}
          viewport={{ once: true }}
          className="mt-3 h-1 rounded-full bg-primary"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {certificatesList.map((cert: any, idx: number) => (
            <motion.div
              key={cert.id || `cert-${idx}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(var(--primary),0.1)] hover:bg-white/10 hover:border-white/10"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="rounded-lg bg-primary/10 p-2 text-primary">
                      <Award size={20} />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {cert.title}
                    </h3>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-1">
                    {cert.issuer}
                  </p>
                  
                  {cert.date && (
                    <p className="text-xs text-muted-foreground/70 mb-3">
                      {cert.date}
                    </p>
                  )}
                  
                  {cert.link && (
                    <a 
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                    >
                      View Certificate
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
