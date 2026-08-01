import type { SalaryResult } from "../types";
import { formatCurrency } from "../utils/helpers";
import { TrendingUp, Wallet, Receipt, Shield, Percent } from "lucide-react";

interface Props {
  result: SalaryResult;
}

export default function SalaryResult({ result }: Props) {
  const cards = [
    {
      label: "Monthly Take Home",
      value: formatCurrency(result.monthly_take_home),
      icon: Wallet,
      color: "text-success bg-green-50 dark:bg-green-900/20",
    },
    {
      label: "Yearly In-Hand",
      value: formatCurrency(result.yearly_take_home),
      icon: TrendingUp,
      color: "text-primary bg-blue-50 dark:bg-blue-900/20",
    },
    {
      label: "Income Tax",
      value: formatCurrency(result.income_tax),
      icon: Receipt,
      color: "text-danger bg-red-50 dark:bg-red-900/20",
    },
    {
      label: "Effective Tax Rate",
      value: `${result.effective_tax_rate}%`,
      icon: Percent,
      color: "text-warning bg-yellow-50 dark:bg-yellow-900/20",
    },
    {
      label: "Gross Salary",
      value: formatCurrency(result.gross_salary),
      icon: Wallet,
      color: "text-purple-600 bg-purple-50 dark:bg-purple-900/20",
    },
    {
      label: "Employee PF (Yearly)",
      value: formatCurrency(result.employee_pf_yearly),
      icon: Shield,
      color: "text-orange-600 bg-orange-50 dark:bg-orange-900/20",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-5"
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${card.color}`}>
                <card.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {card.label}
                </p>
                <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">
                  {card.value}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
