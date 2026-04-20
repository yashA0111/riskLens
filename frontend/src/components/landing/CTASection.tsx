"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CTASection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-indigo-900/20 to-cyan-600/20" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px]" />

          <div className="relative glass-strong rounded-3xl p-12 md:p-16 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
              Experience{" "}
              <span className="gradient-text">RiskLens</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto text-lg mb-8">
              See transparent AI in action. Upload your data, get predictions, and
              understand every decision.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/demo">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-xl shadow-indigo-500/20 cursor-pointer group"
                >
                  Launch Demo
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="#architecture">
                <Button
                  variant="outline"
                  size="lg"
                  className="glass border-border hover:bg-white/5 cursor-pointer"
                >
                  Explore Architecture
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
