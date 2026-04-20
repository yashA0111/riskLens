"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function DemoPreviewSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-muted-foreground mb-4">
            Live Demo
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            See It{" "}
            <span className="gradient-text">In Action</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Upload a dataset or fill in borrower details &mdash; get instant predictions
            with full SHAP explanations.
          </p>
        </motion.div>

        {/* Demo flow visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-strong rounded-2xl p-8 glow-primary">
            {/* Steps */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[
                {
                  step: "01",
                  title: "Input Data",
                  desc: "Upload CSV or fill the form with borrower details",
                  color: "text-indigo-400",
                },
                {
                  step: "02",
                  title: "ML Prediction",
                  desc: "XGBoost model processes features and generates risk score",
                  color: "text-cyan-400",
                },
                {
                  step: "03",
                  title: "Explain",
                  desc: "SHAP values reveal which features drove the decision",
                  color: "text-emerald-400",
                },
              ].map((item, i) => (
                <div key={item.step} className="text-center">
                  <div className={`text-3xl font-bold ${item.color} mb-2`}>
                    {item.step}
                  </div>
                  <h4 className="text-sm font-semibold mb-1">{item.title}</h4>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                  {i < 2 && (
                    <div className="hidden md:block absolute">
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mock result preview */}
            <div className="glass rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-muted-foreground">Prediction Result</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-emerald-400">Live</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-400">67.3%</div>
                  <div className="text-[10px] text-muted-foreground mt-1">Default Probability</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-400">MEDIUM</div>
                  <div className="text-[10px] text-muted-foreground mt-1">Risk Classification</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-indigo-400">PAY_0</div>
                  <div className="text-[10px] text-muted-foreground mt-1">Top Risk Factor</div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-8">
            <Link href="/demo">
              <Button
                size="lg"
                className="bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-xl shadow-indigo-500/20 cursor-pointer group"
              >
                Launch Demo
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
