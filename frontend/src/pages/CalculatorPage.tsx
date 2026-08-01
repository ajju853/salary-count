import { FormProvider, useForm } from "react-hook-form";
import type { SalaryInput } from "../types";
import { useSalaryCalculation } from "../hooks/useSalary";
import SalaryForm from "../components/SalaryForm";
import SalaryResult from "../components/SalaryResult";
import TaxBreakdown from "../components/TaxBreakdown";
import PFBreakdown from "../components/PFBreakdown";
import CTCPieChart from "../components/CTCPieChart";
import MonthlyBarChart from "../components/MonthlyBarChart";
import FAQ from "../components/FAQ";
import { Loader2, Calculator } from "lucide-react";

const defaultValues: SalaryInput = {
  ctc: 0,
  bonus: 0,
  tax_regime: "new",
  age: 30,
  state: "",
  pf_employer: 0,
  pf_employee: 0,
  professional_tax: 0,
  other_deductions: 0,
  home_loan_interest: 0,
  nps_employer: 0,
};

export default function CalculatorPage() {
  const methods = useForm<SalaryInput>({
    defaultValues,
  });
  const mutation = useSalaryCalculation();

  const onSubmit = (data: SalaryInput) => {
    mutation.mutate(data);
  };

  const result = mutation.data;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-3">
          <span className="text-primary">Indian Salary</span> Calculator
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Calculate your in-hand salary from CTC instantly. Accurate tax
          calculations for FY 2024-25 with New & Old tax regimes.
        </p>
      </div>

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Left: Form */}
            <div className="lg:col-span-1">
              <SalaryForm />
              <button
                type="submit"
                disabled={mutation.isPending}
                className="w-full mt-4 py-3 px-6 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Calculating...
                  </>
                ) : (
                  <>
                    <Calculator className="w-5 h-5" /> Calculate Salary
                  </>
                )}
              </button>

              {mutation.isError && (
                <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-danger text-sm">
                  Something went wrong. Please check your inputs and try again.
                </div>
              )}
            </div>

            {/* Right: Results */}
            <div className="lg:col-span-2">
              {result ? (
                <SalaryResult result={result} />
              ) : (
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 flex flex-col items-center justify-center text-center">
                  <Calculator className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-4" />
                  <h3 className="text-lg font-medium text-gray-500 dark:text-gray-400">
                    Enter your CTC and click Calculate
                  </h3>
                  <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
                    Your salary breakdown will appear here
                  </p>
                </div>
              )}
            </div>
          </div>
        </form>
      </FormProvider>

      {/* Detailed breakdowns + Charts */}
      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <TaxBreakdown result={result} />
          <PFBreakdown result={result} />
        </div>
      )}

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <CTCPieChart result={result} />
          <MonthlyBarChart result={result} />
        </div>
      )}

      {/* FAQ */}
      <FAQ />
    </div>
  );
}
