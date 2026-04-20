"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  Brain,
  Layers,
  MessageSquare,
  FileSearch,
  Activity,
} from "lucide-react";

const futureItems = [
  {
    icon: Activity,
    title: "LSTM Sequential Risk",
    description:
      "Process payment history as a time series to detect behavioral patterns like sudden deterioration or cyclical stress.",
    tech: "PyTorch LSTM",
  },
  {
    icon: Layers,
    title: "Autoencoder Anomaly Detection",
    description:
      "Train on normal borrower profiles and flag anomalous applicants based on reconstruction error in the latent space.",
    tech: "PyTorch Autoencoder",
  },
  {
    icon: Brain,
    title: "GenAI Risk Narration",
    description:
      "Convert mathematical model outputs into professional credit assessment narratives that loan officers can read and act on.",
    tech: "Gemini / Claude API",
  },
  {
    icon: FileSearch,
    title: "Document Parsing",
    description:
      "Extract structured financial data from bank statements, salary slips, and ITR documents using LLM-powered parsing.",
    tech: "LLM + PDF Processing",
  },
  {
    icon: MessageSquare,
    title: "Conversational Audit",
    description:
      'Interactive Q&A about any prediction — ask "Why was this rejected?" and get grounded, data-backed answers.',
    tech: "RAG + Grounded AI",
  },
];

export function FutureScopeSection() {
  return (
    <section id="future" className="py-24 relative scroll-mt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-muted-foreground mb-4">
            Roadmap
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            What&apos;s{" "}
            <span className="gradient-text-warm">Coming Next</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            The MVP demonstrates the classical ML core. These modules are designed and
            architected, ready for future integration.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-4">
          {futureItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-strong rounded-xl p-6 flex gap-5 group hover:border-purple-500/20 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0 group-hover:bg-purple-500/20 transition-colors">
                <item.icon className="w-5 h-5 text-purple-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <Badge
                    variant="outline"
                    className="text-[10px] text-muted-foreground border-border hover:bg-muted"
                  >
                    {item.tech}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
