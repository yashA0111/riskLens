"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Eye, Scale } from "lucide-react";

const problems = [
  {
    icon: ShieldAlert,
    title: "Opaque Decisions",
    description:
      "Traditional credit scoring models operate as black boxes. Borrowers are denied without explanation, and regulators cannot audit the logic.",
  },
  {
    icon: Eye,
    title: "Hidden Bias",
    description:
      "Without transparency, discriminatory patterns go undetected. Fairness cannot be measured if the decision process is invisible.",
  },
  {
    icon: Scale,
    title: "Regulatory Pressure",
    description:
      "Financial regulators increasingly require explainability. Models that cannot justify their outputs face compliance risks.",
  },
];

export function ProblemSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-muted-foreground mb-4">
            The Problem
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            The{" "}
            <span className="gradient-text">Black Box</span>{" "}
            Problem
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Credit risk models make life-changing decisions every day, yet most
            operate without any transparency or accountability.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((problem, i) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-strong rounded-2xl p-8 group hover:border-red-500/20 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-5 group-hover:bg-red-500/20 transition-colors">
                <problem.icon className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-lg font-semibold mb-3">{problem.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
