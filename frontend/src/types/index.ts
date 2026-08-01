export interface SalaryInput {
  ctc: number;
  bonus: number;
  tax_regime: "old" | "new";
  age: number;
  state: string;
  pf_employer: number;
  pf_employee: number;
  professional_tax: number;
  other_deductions: number;
  home_loan_interest: number;
  nps_employer: number;
}

export interface SalaryResult {
  ctc: number;
  bonus: number;
  gross_salary: number;
  basic_salary: number;
  hra: number;
  special_allowance: number;
  employer_pf_yearly: number;
  employee_pf_yearly: number;
  employee_pf_monthly: number;
  professional_tax_yearly: number;
  taxable_income: number;
  income_tax: number;
  total_deductions: number;
  yearly_take_home: number;
  monthly_take_home: number;
  effective_tax_rate: number;
  tax_regime: string;
  age: number;
  state: string;
  monthly_breakdown: {
    gross: number;
    tax: number;
    pf: number;
    pt: number;
    other: number;
    take_home: number;
  };
  ctc_breakdown: {
    take_home: number;
    tax: number;
    pf_employer: number;
    pf_employee: number;
    professional_tax: number;
    bonus: number;
    other: number;
  };
}

export interface HistoryItem {
  id: number;
  ctc: number;
  bonus: number;
  tax_regime: string;
  monthly_take_home: number;
  yearly_take_home: number;
  created_at: string;
}

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu & Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "West Bengal",
  "Arunachal Pradesh",
  "Assam",
  "Lakshadweep",
  "Puducherry",
];
