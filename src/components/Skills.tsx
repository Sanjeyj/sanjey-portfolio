import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Shield, 
  Network, 
  Bug, 
  Lock,
  Terminal,
  FileSearch,
  Activity,
  Eye,
  Fingerprint,
  Landmark,
  Code2,
  Crosshair
} from "lucide-react";

const skills = [
  { name: "SIEM", icon: Activity },
  { name: "Threat Detection", icon: Eye },
  { name: "SOC Operations", icon: Shield },
  { name: "Identity & Access Management (IAM)", icon: Fingerprint },
  { name: "Wireshark & Network Analysis", icon: Network },
  { name: "Vulnerability Assessment", icon: Bug },
  { name: "Penetration Testing", icon: Lock },
  { name: "Fintech Security", icon: Landmark },
  { name: "Python (Security Scripting)", icon: Code2 },
  { name: "MITRE ATT&CK Framework", icon: Crosshair }
];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-20" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 neon-text">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            const colorClass = index % 2 === 0 ? "primary" : "secondary";
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="glass glass-hover p-5 rounded-xl gradient-border group"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${
                    colorClass === "primary" ? "bg-primary/20" : "bg-secondary/20"
                  }`}>
                    <Icon className={`w-6 h-6 ${
                      colorClass === "primary" ? "text-primary" : "text-secondary"
                    }`} />
                  </div>
                  <span className="font-semibold text-foreground text-sm sm:text-base">{skill.name}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
