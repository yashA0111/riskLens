"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, FormInput } from "lucide-react";
import { CSVUpload } from "@/components/demo/CSVUpload";
import { ManualForm } from "@/components/demo/ManualForm";

export default function DemoPage() {
  const [activeTab, setActiveTab] = useState("csv");

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-muted-foreground mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live Prediction Engine
          </div>
          <h1 className="text-3xl lg:text-5xl font-bold tracking-tight mb-3">
            Credit Risk{" "}
            <span className="gradient-text">Demo</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Upload a CSV dataset for batch analysis or manually enter borrower
            details for a single prediction.
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="glass-strong p-1 rounded-xl">
                <TabsTrigger
                  value="csv"
                  className="rounded-lg px-6 py-2.5 data-[state=active]:bg-indigo-600 data-[state=active]:text-white cursor-pointer transition-all"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload CSV
                </TabsTrigger>
                <TabsTrigger
                  value="form"
                  className="rounded-lg px-6 py-2.5 data-[state=active]:bg-indigo-600 data-[state=active]:text-white cursor-pointer transition-all"
                >
                  <FormInput className="w-4 h-4 mr-2" />
                  Manual Form
                </TabsTrigger>
              </TabsList>
            </div>
          </Tabs>

          {/* Content rendered conditionally to avoid duplicate key issues */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === "csv" ? <CSVUpload /> : <ManualForm />}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
