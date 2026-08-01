import type { SalaryResult } from "../types";
import { formatCurrency } from "../utils/helpers";

interface Props {
  result: SalaryResult;
}

export default function PFBreakdown({ result }: Props) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        🛡️ PF Breakdown
      </h2>
      <div className="space-y-2">
        <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
          <span className="text-gray-600 dark:text-gray-400">Employer PF (Yearly)</span>
          <span className="font-medium text-gray-900 dark:text-white">
            {formatCurrency(result.employer_pf_yearly)}
          </span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
          <span className="text-gray-600 dark:text-gray-400">Employee PF (Monthly)</span>
          <span className="font-medium text-gray-900 dark:text-white">
            {formatCurrency(result.employee_pf_monthly)}
          </span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
          <span className="text-gray-600 dark:text-gray-400">Employee PF (Yearly)</span>
          <span className="font-medium text-gray-900 dark:text-white">
            {formatCurrency(result.employee_pf_yearly)}
          </span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
          <span className="text-gray-600 dark:text-gray-400">Professional Tax (Yearly)</span>
          <span className="font-medium text-gray-900 dark:text-white">
            {formatCurrency(result.professional_tax_yearly)}
          </span>
        </div>
        <div className="flex justify-between items-center py-2">
          <span className="font-semibold text-gray-900 dark:text-white">Total PF + PT (Yearly)</span>
          <span className="font-bold text-primary">
            {formatCurrency(
              result.employee_pf_yearly +
                result.employer_pf_yearly +
                result.professional_tax_yearly
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
