"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const layers = [
  {
    title: "GenAI Layer",
    subtitle: "Gemini / Claude API",
    items: ["Risk Narrator", "Document Parser", "Conversational Audit"],
    status: "future",
    statusLabel: "Future Scope",
    gradient: "from-purple-500/20 to-purple-500/5",
    borderColor: "border-purple-500/20",
    dotColor: "bg-purple-400",
  },
  {
    title: "Deep Learning Layer",
    subtitle: "PyTorch Neural Networks",
    items: ["Autoencoder (Anomaly)", "LSTM (Sequential Risk)", "Document Embeddings"],
    status: "future",
    statusLabel: "Future Scope",
    gradient: "from-cyan-500/20 to-cyan-500/5",
    borderColor: "border-cyan-500/20",
    dotColor: "bg-cyan-400",
  },
  {
    title: "Classical ML Layer",
    subtitle: "Scikit-learn & XGBoost",
    items: ["Logistic Regression", "XGBoost Ensemble", "SHAP Explainer"],
    status: "active",
    statusLabel: "MVP - Active",
    gradient: "from-indigo-500/20 to-indigo-500/5",
    borderColor: "border-indigo-500/30",
    dotColor: "bg-indigo-400",
  },
];

export function ArchitectureSection() {
  return (
    <section id="architecture" className="py-24 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-muted-foreground mb-4">
            Architecture
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            A{" "}
            <span className="gradient-text">Layered</span>{" "}
            AI Architecture
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Each layer does what it&apos;s genuinely good at. Classical ML for the MVP,
            with deep learning and GenAI designed for future integration.
          </p>
        </motion.div>

        {/* Architecture Stack */}
        <div className="max-w-3xl mx-auto space-y-4">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`glass-strong rounded-2xl p-6 border ${layer.borderColor} relative overflow-hidden group`}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r ${layer.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold">{layer.title}</h3>
                    <Badge
                      variant={layer.status === "active" ? "default" : "outline"}
                      className={
                        layer.status === "active"
                          ? "bg-indigo-500/20 text-indigo-300 border-indigo-500/30 hover:bg-indigo-500/30"
                          : "text-muted-foreground border-border hover:bg-muted"
                      }
                    >
                      {layer.statusLabel}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{layer.subtitle}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {layer.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg glass text-xs text-muted-foreground"
                    >
                      <div className={`w-1.5 h-1.5 rounded-full ${layer.dotColor}`} />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Connection line */}
              {i < layers.length - 1 && (
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-px h-4 bg-border z-20" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Deep dive link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-10"
        >
          <p className="text-xs text-muted-foreground mb-4">
            Each layer feeds into the one below &mdash; future modules will enhance, not replace
          </p>
          <Link href="/architecture">
            <Button
              variant="outline"
              className="glass border-border hover:bg-white/5 cursor-pointer group"
            >
              Explore Full Architecture
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
