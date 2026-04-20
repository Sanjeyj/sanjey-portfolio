import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Linkedin, Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const LetsConnect = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const links = [
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/jj-sanjey",
      icon: Linkedin,
    },
    {
      label: "GitHub",
      href: "https://github.com/sanjeyj",
      icon: Github,
    },
    {
      label: "TryHackMe",
      href: "https://tryhackme.com/p/Sandyoo7",
      icon: ExternalLink,
    },
  ];

  return (
    <section id="connect" ref={ref} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 neon-text">Let's Connect</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Open to SOC Analyst, Junior Cybersecurity Analyst, and Security Engineer roles — full-time 2025.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          {links.map((link, index) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              >
                <Button size="lg" className="glass glass-hover group px-8">
                  <Icon className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                  {link.label}
                </Button>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default LetsConnect;
