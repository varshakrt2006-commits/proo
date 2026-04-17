import { motion } from "framer-motion";
import { Mail, Phone, Heart, Linkedin, Github } from "lucide-react";

const contacts = [
  { icon: Phone, label: "Phone", value: "8660896718", href: "tel:8660896718" },
  { icon: Mail, label: "Email", value: "varshakrt2006@gmail.com", href: "mailto:varshakrt2006@gmail.com" },
  { icon: Heart, label: "Interests", value: "Coding, UI Design, App Dev", href: undefined },
];

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/varsha-v-89b093363" },
  { icon: Github, label: "GitHub", href: "https://github.com/varshakrt2006-commits" },
];

export default function ContactSection({ contact }: { contact?: any }) {
  const dynamicContacts = [
    { icon: Phone, label: "Phone", value: contact?.phone || "8660896718", href: contact?.phone ? `tel:${contact.phone}` : "tel:8660896718" },
    { icon: Mail, label: "Email", value: contact?.email || "varshakrt2006@gmail.com", href: contact?.email ? `mailto:${contact.email}` : "mailto:varshakrt2006@gmail.com" },
    { icon: Heart, label: "Interests", value: "Coding, UI Design, App Dev", href: undefined },
  ];

  const dynamicSocials = [
    { icon: Linkedin, label: "LinkedIn", href: contact?.linkedin || "https://www.linkedin.com/in/varsha-v-89b093363" },
    { icon: Github, label: "GitHub", href: "https://github.com/varshakrt2006-commits" },
  ];

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-24">
      <div className="mx-auto max-w-5xl relative z-10">
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl font-bold text-foreground sm:text-4xl"
        >
          Get in Touch
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 64 }}
          viewport={{ once: true }}
          className="mt-3 h-1 rounded-full bg-primary"
        />

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {/* Info cards */}
          <div className="space-y-4">
            {dynamicContacts.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex items-center gap-5 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(var(--primary),0.08)] hover:bg-white/10 hover:border-white/10"
              >
                <div className="rounded-xl bg-primary/10 p-3.5 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 group-hover:rotate-3 shadow-sm">
                  <c.icon size={22} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/80 mb-1">
                    {c.label}
                  </p>
                  {c.href ? (
                    <a href={c.href} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                      {c.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-foreground">{c.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Social + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-start justify-center rounded-3xl border border-white/5 bg-white/5 backdrop-blur-xl p-10 transition-all hover:bg-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.05)]"
          >
            <h3 className="font-heading text-2xl font-bold text-foreground">
              Let's Connect
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              I'm always open to discussing new projects, ideas, or
              opportunities to grow. Feel free to reach out using the link below!
            </p>

            <div className="mt-8 flex gap-4">
              {dynamicSocials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="rounded-xl border border-white/10 bg-white/5 p-3.5 text-muted-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:scale-110 hover:-rotate-6 shadow-sm"
                >
                  <s.icon size={22} />
                </a>
              ))}
            </div>

            <a
              href={contact?.email ? `mailto:${contact.email}` : "mailto:varshakrt2006@gmail.com"}
              className="mt-10 inline-flex rounded-xl bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_0_20px_rgba(var(--primary),0.3)] transition-all duration-300 hover:scale-105 hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(var(--primary),0.5)]"
            >
              Send a Message
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
