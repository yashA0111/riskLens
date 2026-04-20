"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Upload,
  FileText,
  Shield,
  Cpu,
  FlaskConical,
} from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "SHAP Explanations",
    description: "Every prediction includes a full feature contribution breakdown powered by SHAP values.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
  },
  {
    icon: Upload,
    title: "CSV Batch Upload",
    description: "Upload entire datasets for batch risk assessment with summary statistics and charts.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    icon: FileText,
    title: "Manual Form Input",
    description: "Enter individual borrower details through a clean form for single predictions.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Shield,
    title: "Risk Classification",
    description: "Automatic LOW / MEDIUM / HIGH risk labeling with calibrated probability scores.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: Cpu,
    title: "Real-time Predictions",
    description: "Instant inference from a pre-trained XGBoost model loaded at server startup.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    icon: FlaskConical,
    title: "Model Transparency",
    description: "Full visibility into model architecture, training metrics, and feature importance rankings.",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative scroll-mt-20">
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
            Features
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Everything You{" "}
            <span className="gradient-text">Need</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A complete credit risk analysis toolkit built for analysts, researchers,
            and anyone who values transparent AI.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-strong rounded-2xl p-6 group hover:border-indigo-500/20 transition-all cursor-default"
            >
              <div className={`w-11 h-11 rounded-xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-5 h-5 ${feature.color}`} />
              </div>
              <h3 className="text-base font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
