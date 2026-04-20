"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getFeatureLabel } from "@/lib/featureLabels";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface SingleResultProps {
  result: {
    prediction: number;
    probability: number;
    risk_label: string;
    risk_color: string;
    confidence: number;
    shap_values: Array<{ feature: string; value: number; abs_value: number }>;
    shap_base_value: number;
    input_features: Record<string, number>;
  };
  onReset: () => void;
}

const riskConfig: Record<string, { gradient: string; bg: string; text: string; ring: string }> = {
  LOW: {
    gradient: "from-emerald-500 to-emerald-400",
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    ring: "ring-emerald-500/20",
  },
  MEDIUM: {
    gradient: "from-amber-500 to-amber-400",
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    ring: "ring-amber-500/20",
  },
  HIGH: {
    gradient: "from-red-500 to-red-400",
    bg: "bg-red-500/10",
    text: "text-red-400",
    ring: "ring-red-500/20",
  },
};

export function SingleResult({ result, onReset }: SingleResultProps) {
  const config = riskConfig[result.risk_label] || riskConfig.MEDIUM;
  const percentage = Math.round(result.probability * 100);

  // Prepare SHAP chart data
  const shapData = result.shap_values.slice(0, 10).map((sv) => ({
    feature: getFeatureLabel(sv.feature),
    rawFeature: sv.feature,
    value: parseFloat(sv.value.toFixed(4)),
    fill: sv.value > 0 ? "#ef4444" : "#10b981",
  }));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back button */}
      <Button
        variant="outline"
        onClick={onReset}
        className="glass border-border hover:bg-white/5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        New Prediction
      </Button>

      {/* Risk Score Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong rounded-2xl p-8"
      >
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Risk Gauge */}
          <div className="flex flex-col items-center">
            <div className="relative w-40 h-40">
              {/* Background circle */}
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="8"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke={result.risk_color}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${percentage * 3.27} 327`}
                  initial={{ strokeDasharray: "0 327" }}
                  animate={{ strokeDasharray: `${percentage * 3.27} 327` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.span
                  className="text-3xl font-bold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  {percentage}%
                </motion.span>
                <span className="text-xs text-muted-foreground">Default Risk</span>
              </div>
            </div>
          </div>

          {/* Risk Classification */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
              <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center`}>
                <Shield className={`w-5 h-5 ${config.text}`} />
              </div>
              <div>
                <div className={`text-2xl font-bold ${config.text}`}>
                  {result.risk_label} RISK
                </div>
                <div className="text-xs text-muted-foreground">
                  {result.prediction === 1 ? "Likely to default" : "Likely to pay"}
                </div>
              </div>
            </div>
          </div>

          {/* Confidence */}
          <div className="text-center">
            <div className="text-xs text-muted-foreground mb-2">Model Confidence</div>
            <div className="text-3xl font-bold text-indigo-400">
              {(result.confidence * 100).toFixed(1)}%
            </div>
            <div className="w-full h-2 rounded-full bg-white/5 mt-3">
              <motion.div
                className="h-full rounded-full bg-indigo-500"
                initial={{ width: 0 }}
                animate={{ width: `${result.confidence * 100}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* SHAP Explanation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-strong rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold">Feature Contributions (SHAP)</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              <span className="text-red-400">Red</span> = increases risk · <span className="text-emerald-400">Green</span> = decreases risk · <span className="text-indigo-400 cursor-help border-b border-dashed border-indigo-400/40" title="SHAP (SHapley Additive exPlanations) uses game theory to measure how much each feature contributed to this prediction. Longer bars = stronger influence.">What is SHAP?</span>
            </p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart
            data={shapData.slice(0, 7)}
            layout="vertical"
            margin={{ left: 10, right: 20 }}
          >
            <XAxis type="number" tick={{ fill: "#94a3b8", fontSize: 10 }} />
            <YAxis
              type="category"
              dataKey="feature"
              tick={{ fill: "#94a3b8", fontSize: 11 }}
              width={140}
            />
            <Tooltip
              contentStyle={{
                background: "rgba(15,15,25,0.95)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                fontSize: "12px",
                color: "#e2e8f0",
              }}
              itemStyle={{ color: "#e2e8f0" }}
              labelStyle={{ color: "#94a3b8" }}
              formatter={(value: unknown) => [Number(value).toFixed(4), "SHAP Value"]}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
              {shapData.slice(0, 7).map((entry, i) => (
                <Cell key={i} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Feature breakdown table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-strong rounded-2xl overflow-hidden"
      >
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-semibold">Feature Contribution Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Feature</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">SHAP Value</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Impact</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Direction</th>
              </tr>
            </thead>
            <tbody>
              {result.shap_values.slice(0, 15).map((sv) => (
                <tr key={sv.feature} className="border-b border-border/30">
                  <td className="px-4 py-2.5">
                    <div className="font-medium">{getFeatureLabel(sv.feature)}</div>
                    <div className="text-[10px] text-muted-foreground/60">{sv.feature}</div>
                  </td>
                  <td className="px-4 py-2.5 text-muted-foreground">
                    {sv.value.toFixed(4)}
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="w-20 h-1.5 rounded-full bg-white/5">
                      <div
                        className={`h-full rounded-full ${sv.value > 0 ? "bg-red-400" : "bg-emerald-400"}`}
                        style={{ width: `${Math.min((sv.abs_value / (result.shap_values[0]?.abs_value || 1)) * 100, 100)}%` }}
                      />
                    </div>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className={`text-[10px] font-medium ${sv.value > 0 ? "text-red-400" : "text-emerald-400"}`}>
                      {sv.value > 0 ? "Increases Risk" : "Decreases Risk"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
