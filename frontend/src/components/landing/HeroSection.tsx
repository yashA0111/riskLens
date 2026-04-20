"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-muted-foreground mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Powered by XGBoost & SHAP
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6">
              Transparent{" "}
              <span className="gradient-text">AI</span>
              <br />
              for Credit{" "}
              <span className="gradient-text-warm">Risk</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed">
              Predict credit default with machine learning, then explain every
              decision with full mathematical transparency. No black boxes.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/demo">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-xl shadow-indigo-500/20 cursor-pointer group"
                >
                  Try the Demo
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="#architecture">
                <Button
                  variant="outline"
                  size="lg"
                  className="glass border-border hover:bg-white/5 cursor-pointer"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Learn More
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Right: Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden lg:block"
        >
          <div className="relative">
            {/* Main card */}
            <div className="glass-strong rounded-2xl p-6 glow-primary">
              {/* Header bar */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="text-xs text-muted-foreground ml-2">RiskLens Dashboard</span>
              </div>

              {/* Risk Score */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="glass rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-emerald-400">72%</div>
                  <div className="text-[10px] text-muted-foreground mt-1">Low Risk</div>
                </div>
                <div className="glass rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-amber-400">21%</div>
                  <div className="text-[10px] text-muted-foreground mt-1">Medium Risk</div>
                </div>
                <div className="glass rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-red-400">7%</div>
                  <div className="text-[10px] text-muted-foreground mt-1">High Risk</div>
                </div>
              </div>

              {/* SHAP-like bars */}
              <div className="glass rounded-xl p-4 space-y-3">
                <div className="text-xs text-muted-foreground mb-2">Feature Impact</div>
                {[
                  { name: "PAY_0", value: 78, color: "bg-red-400" },
                  { name: "LIMIT_BAL", value: 62, color: "bg-indigo-400" },
                  { name: "PAY_AMT1", value: 51, color: "bg-cyan-400" },
                  { name: "AGE", value: 35, color: "bg-emerald-400" },
                  { name: "BILL_AMT1", value: 28, color: "bg-amber-400" },
                ].map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <span className="text-[10px] text-muted-foreground w-16 text-right">{item.name}</span>
                    <div className="flex-1 h-2 rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className={`h-full rounded-full ${item.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 }}
              className="absolute -bottom-4 -left-4 glass-strong rounded-xl p-3 glow-accent"
            >
              <div className="text-xs text-muted-foreground">Model</div>
              <div className="text-sm font-semibold text-cyan-400">XGBoost</div>
              <div className="text-[10px] text-muted-foreground">AUC: 0.78</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4 }}
              className="absolute -top-4 -right-4 glass-strong rounded-xl p-3"
            >
              <div className="text-xs text-muted-foreground">Explainer</div>
              <div className="text-sm font-semibold text-indigo-400">SHAP</div>
              <div className="text-[10px] text-muted-foreground">23 features</div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-5 h-8 rounded-full border border-border flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 rounded-full bg-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
}
