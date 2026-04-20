"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Loader2, AlertCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SingleResult } from "./SingleResult";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const paymentStatusOptions = [
  { value: "-2", label: "No consumption" },
  { value: "-1", label: "Paid duly" },
  { value: "0", label: "Minimum payment" },
  { value: "1", label: "1 month delay" },
  { value: "2", label: "2 months delay" },
  { value: "3", label: "3+ months delay" },
];

const defaultFormData = {
  credit_limit: "50000",
  sex: "1",
  education: "2",
  marriage: "2",
  age: "30",
  pay_0: "0",
  pay_2: "0",
  pay_3: "0",
  pay_4: "0",
  pay_5: "0",
  pay_6: "0",
  bill_amt1: "20000",
  bill_amt2: "18000",
  bill_amt3: "17000",
  bill_amt4: "16000",
  bill_amt5: "15000",
  bill_amt6: "14000",
  pay_amt1: "2000",
  pay_amt2: "1800",
  pay_amt3: "1500",
  pay_amt4: "1500",
  pay_amt5: "1200",
  pay_amt6: "1000",
};

export function ManualForm() {
  const [formData, setFormData] = useState(defaultFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const numericData: Record<string, number> = {};
      Object.entries(formData).forEach(([key, val]) => {
        numericData[key] = Number(val);
      });

      const response = await axios.post(`${API_URL}/predict`, {
        type: "single",
        data: numericData,
      });
      setResult(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to get prediction. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  if (result) {
    return <SingleResult result={result} onReset={handleReset} />;
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8">
      {/* Demographics */}
      <div className="glass-strong rounded-2xl p-6">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-5">
          Demographics
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Age</Label>
            <Input
              type="number"
              value={formData.age}
              onChange={(e) => updateField("age", e.target.value)}
              className="glass border-border"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Sex</Label>
            <Select value={formData.sex} onValueChange={(v) => updateField("sex", v)}>
              <SelectTrigger className="glass border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Male</SelectItem>
                <SelectItem value="2">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Education</Label>
            <Select value={formData.education} onValueChange={(v) => updateField("education", v)}>
              <SelectTrigger className="glass border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Graduate School</SelectItem>
                <SelectItem value="2">University</SelectItem>
                <SelectItem value="3">High School</SelectItem>
                <SelectItem value="4">Others</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Marriage</Label>
            <Select value={formData.marriage} onValueChange={(v) => updateField("marriage", v)}>
              <SelectTrigger className="glass border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Married</SelectItem>
                <SelectItem value="2">Single</SelectItem>
                <SelectItem value="3">Others</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Credit Limit (NT$)</Label>
            <Input
              type="number"
              value={formData.credit_limit}
              onChange={(e) => updateField("credit_limit", e.target.value)}
              className="glass border-border"
            />
          </div>
        </div>
      </div>

      {/* Payment History */}
      <div className="glass-strong rounded-2xl p-6">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">
          Payment History
        </h3>
        <p className="text-xs text-muted-foreground mb-5">
          Repayment status for each of the last 6 months
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { key: "pay_0", label: "Most Recent" },
            { key: "pay_2", label: "2 Months Ago" },
            { key: "pay_3", label: "3 Months Ago" },
            { key: "pay_4", label: "4 Months Ago" },
            { key: "pay_5", label: "5 Months Ago" },
            { key: "pay_6", label: "6 Months Ago" },
          ].map((item) => (
            <div key={item.key} className="space-y-2">
              <Label className="text-xs text-muted-foreground">{item.label}</Label>
              <Select
                value={formData[item.key as keyof typeof formData]}
                onValueChange={(v) => updateField(item.key, v)}
              >
                <SelectTrigger className="glass border-border text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {paymentStatusOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>
      </div>

      {/* Bill Amounts */}
      <div className="glass-strong rounded-2xl p-6">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">
          Bill Statement Amounts
        </h3>
        <p className="text-xs text-muted-foreground mb-5">
          Monthly credit card bill amounts in NT$
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="space-y-2">
              <Label className="text-xs text-muted-foreground">Month {n}</Label>
              <Input
                type="number"
                value={formData[`bill_amt${n}` as keyof typeof formData]}
                onChange={(e) => updateField(`bill_amt${n}`, e.target.value)}
                className="glass border-border"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Payment Amounts */}
      <div className="glass-strong rounded-2xl p-6">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">
          Previous Payment Amounts
        </h3>
        <p className="text-xs text-muted-foreground mb-5">
          How much was actually paid each month in NT$
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="space-y-2">
              <Label className="text-xs text-muted-foreground">Month {n}</Label>
              <Input
                type="number"
                value={formData[`pay_amt${n}` as keyof typeof formData]}
                onChange={(e) => updateField(`pay_amt${n}`, e.target.value)}
                className="glass border-border"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 text-red-400 text-sm glass-strong rounded-xl p-4"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </motion.div>
      )}

      {/* Submit */}
      <div className="text-center">
        <Button
          type="submit"
          disabled={loading}
          size="lg"
          className="bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-xl shadow-indigo-500/20 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Predicting...
            </>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              Predict Risk
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
