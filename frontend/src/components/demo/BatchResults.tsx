"use client";

import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp, TrendingDown, Users, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getFeatureLabel } from "@/lib/featureLabels";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

interface BatchResultsProps {
  results: {
    summary: {
      total_rows: number;
      default_predicted: number;
      non_default_predicted: number;
      high_risk_count: number;
      medium_risk_count: number;
      low_risk_count: number;
      high_risk_percentage: number;
      average_probability: number;
    };
    predictions: Array<{
      row_index: number;
      prediction: number;
      probability: number;
      risk_label: string;
      risk_color: string;
    }>;
    feature_importance: Array<{ feature: string; importance: number }>;
    risk_distribution: Array<{ name: string; value: number; color: string }>;
    probability_distribution: Array<{ range: string; count: number }>;
  };
  onReset: () => void;
}

const riskBadgeClasses: Record<string, string> = {
  LOW: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  MEDIUM: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  HIGH: "bg-red-500/10 text-red-400 border-red-500/20",
};

export function BatchResults({ results, onReset }: BatchResultsProps) {
  const { summary, predictions, feature_importance, risk_distribution, probability_distribution } = results;

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Button
        variant="outline"
        onClick={onReset}
        className="glass border-border hover:bg-white/5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Upload New File
      </Button>

      {/* Summary cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { label: "Total Rows", value: summary.total_rows, icon: Users, color: "text-indigo-400" },
          { label: "Average Risk", value: `${(summary.average_probability * 100).toFixed(1)}%`, icon: TrendingUp, color: "text-cyan-400" },
          { label: "High Risk", value: `${summary.high_risk_percentage}%`, icon: AlertTriangle, color: "text-red-400" },
          { label: "Safe", value: summary.non_default_predicted, icon: TrendingDown, color: "text-emerald-400" },
        ].map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-strong rounded-xl p-5"
          >
            <div className="flex items-center gap-2 mb-2">
              <card.icon className={`w-4 h-4 ${card.color}`} />
              <span className="text-xs text-muted-foreground">{card.label}</span>
            </div>
            <div className="text-2xl font-bold">{card.value}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts row */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Feature Importance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-strong rounded-2xl p-6"
        >
          <h3 className="text-sm font-semibold">Feature Importance (SHAP)</h3>
          <p className="text-xs text-muted-foreground mt-0.5 mb-4">
            Top factors across all predictions · <span className="text-indigo-400 cursor-help border-b border-dashed border-indigo-400/40" title="SHAP uses game theory to rank which features had the most impact across all predictions. Longer bars = more influential.">What is SHAP?</span>
          </p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart
              data={feature_importance.slice(0, 7).map(f => ({ ...f, feature: getFeatureLabel(f.feature) }))}
              layout="vertical"
              margin={{ left: 10, right: 20 }}
            >
              <XAxis type="number" tick={{ fill: "#94a3b8", fontSize: 10 }} />
              <YAxis
                type="category"
                dataKey="feature"
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                width={110}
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
              />
              <Bar dataKey="importance" fill="#818cf8" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Risk Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-strong rounded-2xl p-6"
        >
          <h3 className="text-sm font-semibold mb-4">Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={risk_distribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                dataKey="value"
                stroke="none"
              >
                {risk_distribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "rgba(15,15,25,0.95)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "#e2e8f0",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-2">
            {risk_distribution.map((item) => (
              <div key={item.name} className="flex items-center gap-2 text-xs text-muted-foreground">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                {item.name}: {item.value}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Probability Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-strong rounded-2xl p-6"
      >
        <h3 className="text-sm font-semibold mb-4">Probability Distribution</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={probability_distribution}>
            <XAxis dataKey="range" tick={{ fill: "#94a3b8", fontSize: 10 }} />
            <YAxis tick={{ fill: "#94a3b8", fontSize: 10 }} />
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
            />
            <Bar dataKey="count" fill="#22d3ee" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Predictions table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-strong rounded-2xl overflow-hidden"
      >
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-semibold">Prediction Results</h3>
          <p className="text-xs text-muted-foreground mt-1">
            Showing {Math.min(predictions.length, 100)} of {predictions.length} rows
          </p>
        </div>
        <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
          <table className="w-full text-xs">
            <thead className="sticky top-0 bg-[#12121a]">
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Row</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Prediction</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Probability</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Risk</th>
              </tr>
            </thead>
            <tbody>
              {predictions.slice(0, 100).map((row) => (
                <tr key={row.row_index} className="border-b border-border/30 hover:bg-white/[0.02]">
                  <td className="px-4 py-2.5 text-muted-foreground">{row.row_index + 1}</td>
                  <td className="px-4 py-2.5">
                    {row.prediction === 1 ? "Default" : "No Default"}
                  </td>
                  <td className="px-4 py-2.5 text-muted-foreground">
                    {(row.probability * 100).toFixed(1)}%
                  </td>
                  <td className="px-4 py-2.5">
                    <span className={`inline-flex px-2 py-0.5 rounded-md text-[10px] font-medium border ${riskBadgeClasses[row.risk_label]}`}>
                      {row.risk_label}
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
