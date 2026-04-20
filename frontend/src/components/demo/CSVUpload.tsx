"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion } from "framer-motion";
import axios from "axios";
import {
  Upload,
  FileSpreadsheet,
  Loader2,
  AlertCircle,
  CheckCircle2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BatchResults } from "./BatchResults";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface ParsedCSV {
  headers: string[];
  rows: Record<string, string | number>[];
}

function parseCSV(text: string): ParsedCSV {
  const lines = text.trim().split("\n");
  const headers = lines[0].split(",").map((h) => h.replace(/"/g, "").trim());
  const rows = lines.slice(1).map((line) => {
    const values = line.split(",").map((v) => v.replace(/"/g, "").trim());
    const row: Record<string, string | number> = {};
    headers.forEach((h, i) => {
      const num = Number(values[i]);
      row[h] = isNaN(num) ? values[i] : num;
    });
    return row;
  });
  return { headers, rows };
}

export function CSVUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [parsed, setParsed] = useState<ParsedCSV | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<any>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setError(null);
    setResults(null);

    const f = acceptedFiles[0];
    if (!f) return;

    if (!f.name.endsWith(".csv")) {
      setError("Please upload a CSV file");
      return;
    }

    setFile(f);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const data = parseCSV(text);
        setParsed(data);
      } catch {
        setError("Failed to parse CSV file");
      }
    };
    reader.readAsText(f);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "text/csv": [".csv"] },
    maxFiles: 1,
  });

  const handleAnalyze = async () => {
    if (!parsed) return;

    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(`${API_URL}/predict`, {
        type: "batch",
        data: { rows: parsed.rows },
      });
      setResults(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to get predictions. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setParsed(null);
    setResults(null);
    setError(null);
  };

  return (
    <div className="space-y-6">
      {/* Upload area */}
      {!results && (
        <div className="max-w-2xl mx-auto">
          <div
            {...getRootProps()}
            className={`glass-strong rounded-2xl p-10 text-center cursor-pointer transition-all ${
              isDragActive
                ? "border-indigo-500/50 bg-indigo-500/5"
                : "hover:border-indigo-500/20"
            }`}
          >
            <input {...getInputProps()} />
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center mx-auto mb-4">
              <Upload className="w-7 h-7 text-indigo-400" />
            </div>
            {isDragActive ? (
              <p className="text-indigo-400 font-medium">Drop your CSV here</p>
            ) : (
              <>
                <p className="text-foreground font-medium mb-1">
                  Drag & drop a CSV file here
                </p>
                <p className="text-sm text-muted-foreground">
                  or click to browse your files
                </p>
              </>
            )}
          </div>

          {/* File info */}
          {file && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 glass-strong rounded-xl p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <FileSpreadsheet className="w-5 h-5 text-emerald-400" />
                <div>
                  <p className="text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {parsed ? `${parsed.rows.length} rows, ${parsed.headers.length} columns` : "Parsing..."}
                  </p>
                </div>
              </div>
              <button onClick={handleReset} className="text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {/* Preview table */}
          {parsed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 glass-strong rounded-xl overflow-hidden"
            >
              <div className="p-3 border-b border-border">
                <span className="text-xs text-muted-foreground">
                  Preview (first 5 rows)
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border">
                      {parsed.headers.slice(0, 8).map((h) => (
                        <th
                          key={h}
                          className="px-3 py-2 text-left text-muted-foreground font-medium"
                        >
                          {h}
                        </th>
                      ))}
                      {parsed.headers.length > 8 && (
                        <th className="px-3 py-2 text-left text-muted-foreground">
                          +{parsed.headers.length - 8} more
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {parsed.rows.slice(0, 5).map((row, i) => (
                      <tr key={i} className="border-b border-border/50">
                        {parsed.headers.slice(0, 8).map((h) => (
                          <td key={h} className="px-3 py-2 text-muted-foreground">
                            {String(row[h])}
                          </td>
                        ))}
                        {parsed.headers.length > 8 && (
                          <td className="px-3 py-2 text-muted-foreground">...</td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 flex items-center gap-2 text-red-400 text-sm glass-strong rounded-xl p-4"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </motion.div>
          )}

          {/* Analyze button */}
          {parsed && !results && (
            <div className="mt-6 text-center">
              <Button
                onClick={handleAnalyze}
                disabled={loading}
                size="lg"
                className="bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-xl shadow-indigo-500/20 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing {parsed.rows.length} rows...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Analyze Dataset
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Results */}
      {results && (
        <BatchResults results={results} onReset={handleReset} />
      )}
    </div>
  );
}
