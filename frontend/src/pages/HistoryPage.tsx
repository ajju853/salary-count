import { useCalculationHistory, useDeleteCalculation } from "../hooks/useSalary";
import { formatCurrency } from "../utils/helpers";
import { Trash2, Clock } from "lucide-react";

export default function HistoryPage() {
  const { data: history, isLoading } = useCalculationHistory();
  const deleteMutation = useDeleteCalculation();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        Calculation History
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Your recent salary calculations.
      </p>

      {isLoading && (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      )}

      {!isLoading && (!history || history.length === 0) && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 text-center">
          <Clock className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-500 dark:text-gray-400">
            No calculations yet
          </h3>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
            Use the calculator to see your salary breakdown here.
          </p>
        </div>
      )}

      {history && history.length > 0 && (
        <div className="space-y-3">
          {history.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-lg font-bold text-gray-900 dark:text-white">
                    {formatCurrency(item.ctc)}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-primary font-medium">
                    {item.tax_regime === "new" ? "New Regime" : "Old Regime"}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span>
                    Monthly:{" "}
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      {formatCurrency(item.monthly_take_home)}
                    </span>
                  </span>
                  <span>
                    Yearly:{" "}
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      {formatCurrency(item.yearly_take_home)}
                    </span>
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-400">
                  {new Date(item.created_at).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
                <button
                  onClick={() => deleteMutation.mutate(item.id)}
                  className="p-2 text-gray-400 hover:text-danger rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
