import type { SalaryResult } from "../types";
import { formatCurrency } from "../utils/helpers";

interface Props {
  result: SalaryResult;
}

export default function TaxBreakdown({ result }: Props) {
  const rows = [
    { label: "Gross Salary", value: result.gross_salary },
    { label: "Basic Salary (50% of Gross)", value: result.basic_salary },
    { label: "HRA (50% of Basic)", value: result.hra },
    { label: "Special Allowance", value: result.special_allowance },
    {
      label: `Standard Deduction (${result.tax_regime === "new" ? "₹75,000" : "₹50,000"})`,
      value: result.tax_regime === "new" ? 75000 : 50000,
    },
  ];

  const deductionRows = [
    { label: "Taxable Income", value: result.taxable_income, bold: true },
    { label: "Income Tax (incl. 4% Cess)", value: result.income_tax, bold: true },
    { label: "Employee PF", value: result.employee_pf_yearly },
    { label: "Professional Tax", value: result.professional_tax_yearly },
    { label: "Total Deductions", value: result.total_deductions, bold: true },
    { label: "Yearly Take Home", value: result.yearly_take_home, bold: true, highlight: true },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        💰 Salary Breakdown ({result.tax_regime === "new" ? "New" : "Old"} Regime)
      </h2>

      {/* Salary Structure */}
      <div className="space-y-2 mb-6">
        <h3 className="font-semibold text-gray-700 dark:text-gray-300 text-sm uppercase tracking-wider">
          Salary Structure
        </h3>
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700 last:border-0"
          >
            <span className="text-gray-600 dark:text-gray-400">{row.label}</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {formatCurrency(row.value)}
            </span>
          </div>
        ))}
      </div>

      {/* Deductions & Net */}
      <div className="space-y-2">
        <h3 className="font-semibold text-gray-700 dark:text-gray-300 text-sm uppercase tracking-wider">
          Deductions & Take Home
        </h3>
        {deductionRows.map((row) => (
          <div
            key={row.label}
            className={`flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700 last:border-0 ${
              row.highlight
                ? "bg-green-50 dark:bg-green-900/20 -mx-6 px-6 rounded-lg mt-2"
                : ""
            }`}
          >
            <span
              className={
                row.bold
                  ? "font-semibold text-gray-900 dark:text-white"
                  : "text-gray-600 dark:text-gray-400"
              }
            >
              {row.label}
            </span>
            <span
              className={`font-semibold ${
                row.highlight
                  ? "text-success text-lg"
                  : "text-gray-900 dark:text-white"
              }`}
            >
              {formatCurrency(row.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
