import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";

export default function HeroSection({ profile }: { profile?: any }) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      {/* Background soft pastel animated orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden overflow-x-hidden">
        <div className="absolute -top-[20%] -right-[10%] h-[600px] w-[600px] rounded-full bg-primary/20 blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute top-[40%] -left-[10%] h-[500px] w-[500px] rounded-full bg-secondary/30 blur-[100px] animate-pulse" style={{ animationDuration: '6s' }} />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary"
        >
          Hello, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-heading text-5xl font-extrabold leading-tight text-foreground sm:text-6xl md:text-7xl"
        >
          {profile?.name || "Varsha"}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-3 font-heading text-lg font-medium text-muted-foreground sm:text-xl"
        >
          {profile?.role || "..."}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted-foreground"
        >
          {profile?.about || ""}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="rounded-xl relative overflow-hidden group bg-primary/90 backdrop-blur-sm px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_0_20px_rgba(var(--primary),0.3)] transition-all hover:scale-105 hover:bg-primary hover:shadow-[0_0_30px_rgba(var(--primary),0.5)]"
          >
            <span className="relative z-10">View Projects</span>
            <div className="absolute inset-0 h-full w-0 bg-white/20 transition-all duration-300 ease-out group-hover:w-full" />
          </a>
          <a
            href="https://drive.google.com/file/d/1XHnzG5A7knPWLeeArpivHu7h8A8SxYM9/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 backdrop-blur-lg px-8 py-3.5 text-sm font-semibold text-foreground transition-all hover:scale-105 hover:bg-white/10 hover:border-white/20 shadow-xl"
          >
            <Download size={16} className="text-primary transition-transform group-hover:-translate-y-1" /> Download Resume
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-16"
        >
          <a href="#about" aria-label="Scroll down">
            <ArrowDown
              size={20}
              className="mx-auto animate-bounce text-muted-foreground"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
