"use client";

import { motion } from "framer-motion";
import { Target, Search, Zap } from "lucide-react";

const pillars = [
  {
    icon: Target,
    title: "Accurate",
    description: "XGBoost ensemble model trained on real-world credit data with 0.78 ROC-AUC performance.",
    color: "indigo",
    gradient: "from-indigo-500/10 to-indigo-500/5",
    iconBg: "bg-indigo-500/10",
    iconColor: "text-indigo-400",
  },
  {
    icon: Search,
    title: "Explainable",
    description: "Every prediction comes with SHAP feature contributions showing exactly why the decision was made.",
    color: "cyan",
    gradient: "from-cyan-500/10 to-cyan-500/5",
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-400",
  },
  {
    icon: Zap,
    title: "Actionable",
    description: "Risk classification, probability scores, and feature breakdowns that analysts can immediately use.",
    color: "emerald",
    gradient: "from-emerald-500/10 to-emerald-500/5",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
  },
];

export function SolutionSection() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-muted-foreground mb-4">
            The Solution
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            RiskLens:{" "}
            <span className="gradient-text">See Inside</span>{" "}
            the Decision
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            An open, transparent AI system that combines accurate predictions with
            full mathematical explainability.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-strong rounded-2xl p-8 text-center group"
            >
              <div className={`w-14 h-14 rounded-2xl ${pillar.iconBg} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform`}>
                <pillar.icon className={`w-7 h-7 ${pillar.iconColor}`} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{pillar.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
