/**
 * Human-readable labels for model feature names.
 * Used in SHAP charts, tooltips, and result tables.
 */
export const featureLabels: Record<string, string> = {
  LIMIT_BAL: "Credit Limit",
  SEX: "Gender",
  EDUCATION: "Education",
  MARRIAGE: "Marital Status",
  AGE: "Age",
  PAY_0: "Repay (Latest)",
  PAY_2: "Repay (2 Mo)",
  PAY_3: "Repay (3 Mo)",
  PAY_4: "Repay (4 Mo)",
  PAY_5: "Repay (5 Mo)",
  PAY_6: "Repay (6 Mo)",
  BILL_AMT1: "Bill M1",
  BILL_AMT2: "Bill M2",
  BILL_AMT3: "Bill M3",
  BILL_AMT4: "Bill M4",
  BILL_AMT5: "Bill M5",
  BILL_AMT6: "Bill M6",
  PAY_AMT1: "Paid M1",
  PAY_AMT2: "Paid M2",
  PAY_AMT3: "Paid M3",
  PAY_AMT4: "Paid M4",
  PAY_AMT5: "Paid M5",
  PAY_AMT6: "Paid M6",
};

/**
 * Get human-readable label for a feature name.
 * Falls back to the raw name if no mapping exists.
 */
export function getFeatureLabel(name: string): string {
  return featureLabels[name] || name;
}
