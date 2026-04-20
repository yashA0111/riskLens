"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Layers,
  BarChart3,
  Activity,
  FileSearch,
  MessageSquare,
  Shield,
  Cpu,
  TrendingUp,
  GitBranch,
  Zap,
  Target,
  Search,
  Database,
  Code,
} from "lucide-react";

// ── Classical ML Layer Details ───────────────────────────────────────────
const classicalModels = [
  {
    name: "Logistic Regression",
    role: "Interpretable Baseline",
    icon: TrendingUp,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    description:
      "The mathematical foundation of credit scoring. Logistic Regression draws a decision boundary — a hyperplane — in feature space that separates defaulters from non-defaulters.",
    why: "Every financial regulator understands logistic regression. It produces coefficients that directly map to odds ratios — a loan officer can see that a 1-unit increase in PAY_0 multiplies the odds of default by a specific, interpretable factor.",
    how: "Trained with class_weight='balanced' to handle the 78/22 class imbalance. Uses L2 regularization to prevent overfitting on the 23-feature input space. The decision is literally w·x + b — a dot product you can audit by hand.",
    metric: "ROC-AUC: 0.708",
  },
  {
    name: "XGBoost Ensemble",
    role: "Primary Production Model",
    icon: GitBranch,
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    description:
      "Gradient-boosted decision trees that capture non-linear feature interactions logistic regression misses. The primary model behind RiskLens predictions.",
    why: "Google, Stripe, and most major banks still use gradient-boosted trees as their primary model for tabular credit data. They outperform neural networks on structured data because tabular data has no spatial or sequential structure for deep learning to exploit.",
    how: "300 trees, max depth 5, learning rate 0.05, with scale_pos_weight calibrated to the class ratio (3.52). Column and row subsampling (0.8) prevents overfitting. Each tree corrects the errors of the previous ensemble.",
    metric: "ROC-AUC: 0.777",
  },
  {
    name: "SHAP Explainer",
    role: "Mathematical Transparency",
    icon: Search,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    description:
      "SHAP (SHapley Additive exPlanations) uses game theory to allocate the prediction among features — answering 'how much did each feature contribute to this specific decision?'",
    why: "SHAP values are the only feature attribution method with a solid theoretical foundation — they satisfy efficiency, symmetry, linearity, and missingness axioms from cooperative game theory. This means the attributions are provably fair and consistent.",
    how: "For tree-based models, TreeSHAP runs in O(TLD²) time instead of the exponential brute-force computation. It decomposes each prediction into base_value + sum(shap_values), where every feature gets a signed contribution showing its push toward default or safety.",
    metric: "23 features explained",
  },
];

// ── Deep Learning Layer Details ──────────────────────────────────────────
const deepLearningModels = [
  {
    name: "Autoencoder for Anomaly Detection",
    role: "Unsupervised Anomaly Detection",
    icon: Layers,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    description:
      "A neural network trained to compress borrower profiles into a low-dimensional latent space and reconstruct them. Anomalous profiles that the model has never seen produce high reconstruction error.",
    why: "Logistic regression draws a hyperplane and classifies by which side a point falls on. It can miss borrowers who are on the 'safe' side of the boundary but in a completely anomalous region of feature space — people whose profile is unlike anything in the training data.",
    how: "Input x ∈ ℝ¹⁶ → Encoder → z ∈ ℝ⁴ → Decoder → x̂ ∈ ℝ¹⁶. Trained only on normal borrower profiles. The anomaly score IS the L2 distance between input and reconstruction — ||x - x̂||². This score becomes an additional feature fed into the ensemble.",
    architecture: "16 → 12 → 8 → 4 (bottleneck) → 8 → 12 → 16",
    status: "Future Scope",
  },
  {
    name: "LSTM for Sequential Payment Behavior",
    role: "Temporal Pattern Recognition",
    icon: Activity,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    description:
      "Processes payment history as a time series sequence, learning temporal patterns that static features cannot capture.",
    why: "A borrower with stable payments for 24 months then two missed payments last month is far riskier than one with two missed payments 3 years ago and stable since. Static features see the same '2 delinquencies' for both — LSTM sees the trajectory.",
    how: "Each month feeds as a vector of financial metrics (amount paid, amount due, days late, utilization, balance). The hidden state accumulates context across all months, learning patterns like 'stable → sudden deterioration' vs 'historically bad → recent improvement'.",
    architecture: "24 months × 5 features → LSTM(32, 2 layers) → Dense(16) → Sigmoid",
    status: "Future Scope",
  },
  {
    name: "Document Embeddings",
    role: "Unstructured Data Processing",
    icon: FileSearch,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    description:
      "Converts unstructured text from loan documents into 384-dimensional embedding vectors, enabling semantic risk analysis on data that numbers cannot capture.",
    why: "Two applicants with identical numerical profiles but different employment documents — one says 'permanent government employee since 2015', the other says 'freelance contractor, variable income' — should get different risk scores.",
    how: "Pre-trained SentenceTransformer (all-MiniLM-L6-v2) converts text to a 384-dim vector. A learned risk head projects this to a risk score. Mathematically, it's logistic regression in a 384-dimensional semantic space — w·x + b where x is the document embedding.",
    architecture: "Document → SentenceTransformer → ℝ³⁸⁴ → Linear(384, 1) → Sigmoid",
    status: "Future Scope",
  },
];

// ── GenAI Layer Details ──────────────────────────────────────────────────
const genAIModels = [
  {
    name: "Risk Narrator",
    role: "Human-Readable Explanations",
    icon: Brain,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    description:
      "Converts mathematical model outputs — probabilities, SHAP values, risk classifications — into professional credit assessment narratives that loan officers can read and act on.",
    why: "A loan officer reads a paragraph, not a confusion matrix. The gap between a data science tool and a banking product is this narrative layer. Without it, model outputs remain inaccessible to the people who make the actual lending decisions.",
    example:
      '"The applicant presents a high-risk credit profile driven primarily by elevated debt obligations relative to income and a recent pattern of payment irregularities. The primary concern is the combination of high existing EMI burden and the recency of delinquencies."',
    status: "Future Scope",
  },
  {
    name: "Document Parser",
    role: "Automated Data Extraction",
    icon: FileSearch,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    description:
      "LLM-powered extraction of structured financial data from uploaded PDFs — bank statements, salary slips, and ITR documents — eliminating manual data entry.",
    why: "An end-to-end pipeline from document to decision. The borrower uploads their 6-month bank statement PDF → GenAI parses it into structured features → those features feed into the ML models → a risk assessment comes out. No manual data entry.",
    example:
      "Extracts: average_monthly_balance, salary_credits[], bounced_transactions, overdraft_instances, balance_volatility, identified_employer, statement_period_months — all from raw PDF text.",
    status: "Future Scope",
  },
  {
    name: "Conversational Audit",
    role: "Interactive Model Interrogation",
    icon: MessageSquare,
    color: "text-rose-400",
    bg: "bg-rose-500/10",
    description:
      "An LLM grounded in a specific prediction that can answer questions about why a decision was made, simulate what-if scenarios, and verify regulatory compliance.",
    why: "This is what regulatory explainability actually looks like in practice. Not just showing SHAP values, but explaining them in context, answering follow-up questions, and reasoning through counterfactuals.",
    example:
      '"Why was this borrower rejected?" → "The primary driver was the debt-to-income ratio of 73%, which contributed +18.4% to the default probability. Combined with 3 recent delinquencies adding +14.2%, the model assessed insufficient repayment capacity."',
    status: "Future Scope",
  },
];

// ── Pipeline Flow ────────────────────────────────────────────────────────
const pipelineSteps = [
  { label: "Input Layer", desc: "Structured data, payment sequences, documents", icon: Database },
  { label: "Processing", desc: "Feature engineering, normalization, SMOTE", icon: Code },
  { label: "Model Layer", desc: "Parallel inference across all models", icon: Cpu },
  { label: "Ensemble", desc: "Meta-learner stacking all model outputs", icon: GitBranch },
  { label: "Output", desc: "Risk score, SHAP breakdown, narrative", icon: Target },
];

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Link href="/#architecture">
            <Button variant="outline" size="sm" className="glass border-border hover:bg-white/5 cursor-pointer mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            The RiskLens{" "}
            <span className="gradient-text">Architecture</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
            A layered AI architecture where each component does what it&apos;s genuinely good at.
            Classical ML for interpretable predictions, deep learning for patterns humans can&apos;t see,
            and GenAI for making it all accessible. Nothing is added for show.
          </p>
        </motion.div>

        {/* Pipeline Flow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-strong rounded-2xl p-6 mb-12"
        >
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6">
            End-to-End Pipeline
          </h2>
          <div className="flex flex-wrap items-center justify-between gap-4">
            {pipelineSteps.map((step, i) => (
              <div key={step.label} className="flex items-center gap-3">
                <div className="flex flex-col items-center text-center">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-2">
                    <step.icon className="w-5 h-5 text-indigo-400" />
                  </div>
                  <span className="text-xs font-medium">{step.label}</span>
                  <span className="text-[10px] text-muted-foreground max-w-[120px]">{step.desc}</span>
                </div>
                {i < pipelineSteps.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-muted-foreground shrink-0 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* ═══ CLASSICAL ML LAYER ═══ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Classical ML Layer</h2>
              <p className="text-sm text-muted-foreground">Scikit-learn & XGBoost</p>
            </div>
            <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30 hover:bg-indigo-500/30 ml-auto">
              MVP — Active
            </Badge>
          </div>

          <div className="glass-strong rounded-2xl p-6 mb-6">
            <p className="text-muted-foreground leading-relaxed">
              The classical ML layer is the production core of RiskLens. It uses proven, battle-tested
              algorithms that major banks and fintech companies rely on daily. Google, Stripe, and most
              financial institutions still use gradient-boosted trees as their primary model for structured
              credit data — because <strong className="text-foreground">tabular data has no spatial or sequential
              structure for deep learning to exploit</strong>. Neural networks need far more data to outperform
              tree-based methods on structured features, and interpretability degrades significantly.
            </p>
          </div>

          <div className="space-y-4">
            {classicalModels.map((model, i) => (
              <motion.div
                key={model.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-strong rounded-2xl p-6"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-11 h-11 rounded-xl ${model.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                    <model.icon className={`w-5 h-5 ${model.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-semibold">{model.name}</h3>
                      <Badge variant="outline" className="text-[10px] text-muted-foreground border-border">
                        {model.role}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{model.description}</p>
                  </div>
                  <div className="text-right shrink-0 hidden md:block">
                    <div className="text-xs text-muted-foreground">Performance</div>
                    <div className="text-sm font-semibold text-indigo-400">{model.metric}</div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 ml-15">
                  <div className="glass rounded-xl p-4">
                    <div className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">
                      Why This Approach
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{model.why}</p>
                  </div>
                  <div className="glass rounded-xl p-4">
                    <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2">
                      How It Works
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{model.how}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ═══ DEEP LEARNING LAYER ═══ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
              <Layers className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Deep Learning Layer</h2>
              <p className="text-sm text-muted-foreground">PyTorch Neural Networks</p>
            </div>
            <Badge variant="outline" className="text-muted-foreground border-border ml-auto hover:bg-muted">
              Future Scope
            </Badge>
          </div>

          <div className="glass-strong rounded-2xl p-6 mb-6">
            <p className="text-muted-foreground leading-relaxed">
              Deep learning on tabular financial data is <strong className="text-foreground">genuinely harder
              than logistic regression and often performs worse</strong> — this is a known, researched fact.
              So the question isn&apos;t &quot;replace classical ML with neural networks&quot; — it&apos;s
              <strong className="text-foreground"> &quot;where does deep learning actually add value that
              classical ML cannot?&quot;</strong> The answer is three specific places: unsupervised anomaly
              detection, sequential pattern recognition, and unstructured data processing.
            </p>
          </div>

          <div className="space-y-4">
            {deepLearningModels.map((model, i) => (
              <motion.div
                key={model.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-strong rounded-2xl p-6 border border-cyan-500/10"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-11 h-11 rounded-xl ${model.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                    <model.icon className={`w-5 h-5 ${model.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-semibold">{model.name}</h3>
                      <Badge variant="outline" className="text-[10px] text-muted-foreground border-border">
                        {model.role}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{model.description}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="glass rounded-xl p-4">
                    <div className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">
                      Why This Matters
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{model.why}</p>
                  </div>
                  <div className="glass rounded-xl p-4">
                    <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2">
                      How It Works
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{model.how}</p>
                  </div>
                </div>

                {model.architecture && (
                  <div className="glass rounded-xl p-3">
                    <div className="flex items-center gap-2">
                      <Code className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">Architecture</span>
                    </div>
                    <code className="text-xs text-cyan-300 mt-1 block font-mono">{model.architecture}</code>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ═══ GENAI LAYER ═══ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <Brain className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">GenAI Layer</h2>
              <p className="text-sm text-muted-foreground">Gemini / Claude API</p>
            </div>
            <Badge variant="outline" className="text-muted-foreground border-border ml-auto hover:bg-muted">
              Future Scope
            </Badge>
          </div>

          <div className="glass-strong rounded-2xl p-6 mb-6">
            <p className="text-muted-foreground leading-relaxed">
              GenAI adds value in three places that are <strong className="text-foreground">completely different
              from where deep learning helps</strong>. None of them overlap — that&apos;s the elegant architecture.
              GenAI bridges the gap between mathematical model outputs and human decision-making, turning
              probabilities and SHAP values into language that loan officers, auditors, and regulators can
              understand and act on.
            </p>
          </div>

          <div className="space-y-4">
            {genAIModels.map((model, i) => (
              <motion.div
                key={model.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-strong rounded-2xl p-6 border border-purple-500/10"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-11 h-11 rounded-xl ${model.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                    <model.icon className={`w-5 h-5 ${model.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-semibold">{model.name}</h3>
                      <Badge variant="outline" className="text-[10px] text-muted-foreground border-border">
                        {model.role}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{model.description}</p>
                  </div>
                </div>

                <div className="glass rounded-xl p-4 mb-4">
                  <div className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">
                    Why This Matters
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{model.why}</p>
                </div>

                {model.example && (
                  <div className="glass rounded-xl p-4 border-l-2 border-purple-500/30">
                    <div className="text-xs font-semibold text-purple-400 uppercase tracking-wider mb-2">
                      Example Output
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed italic">{model.example}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ═══ VALUE MATRIX ═══ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold mb-6">What Each Component Proves</h2>
          <div className="glass-strong rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-muted-foreground font-medium">Component</th>
                    <th className="px-4 py-3 text-left text-muted-foreground font-medium">To a Recruiter</th>
                    <th className="px-4 py-3 text-left text-muted-foreground font-medium">To an Examiner</th>
                    <th className="px-4 py-3 text-left text-muted-foreground font-medium">To an Investor</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { component: "Logistic Regression", recruiter: "ML fundamentals", examiner: "Statistical math", investor: "Interpretable baseline" },
                    { component: "XGBoost", recruiter: "Ensemble methods", examiner: "Non-linear modeling", investor: "Production-grade accuracy" },
                    { component: "SHAP", recruiter: "Explainable AI", examiner: "Game theory", investor: "Regulatory compliance" },
                    { component: "Autoencoder", recruiter: "Deep learning", examiner: "Unsupervised learning", investor: "Anomaly detection" },
                    { component: "LSTM", recruiter: "Sequence modeling", examiner: "Temporal reasoning", investor: "Behavioral scoring" },
                    { component: "GenAI Narrator", recruiter: "LLM integration", examiner: "Explainability", investor: "Product UX" },
                    { component: "Document Parser", recruiter: "Applied GenAI", examiner: "Information extraction", investor: "Automation ROI" },
                    { component: "Conversational Audit", recruiter: "RAG / grounded AI", examiner: "Regulatory compliance", investor: "Audit trail" },
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-border/30 hover:bg-white/[0.02]">
                      <td className="px-4 py-2.5 font-medium text-foreground">{row.component}</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{row.recruiter}</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{row.examiner}</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{row.investor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-3 text-center italic">
            Every component has a reason to exist. Nothing is added for show.
          </p>
        </motion.div>

        {/* ═══ CTA ═══ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong rounded-2xl p-8 text-center"
        >
          <h2 className="text-2xl font-bold mb-3">
            See the Classical ML Layer{" "}
            <span className="gradient-text">In Action</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-6">
            The MVP demonstrates the production core. Upload data, get predictions,
            and explore SHAP explanations — all powered by real ML.
          </p>
          <Link href="/demo">
            <Button
              size="lg"
              className="bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-xl shadow-indigo-500/20 cursor-pointer group"
            >
              Try the Demo
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
