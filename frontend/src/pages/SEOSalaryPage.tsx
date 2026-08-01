import { useParams, Navigate } from "react-router-dom";
import { FormProvider, useForm } from "react-hook-form";
import type { SalaryInput } from "../types";
import { useSalaryCalculation } from "../hooks/useSalary";
import SalaryForm from "../components/SalaryForm";
import SalaryResult from "../components/SalaryResult";
import TaxBreakdown from "../components/TaxBreakdown";
import CTCPieChart from "../components/CTCPieChart";
import MonthlyBarChart from "../components/MonthlyBarChart";
import { Loader2, Calculator } from "lucide-react";
import { useEffect } from "react";

const VALID_LPAS = [8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 70, 80, 90, 100];

export default function SEOSalaryPage() {
  const { lpa } = useParams<{ lpa: string }>();
  const lpaNum = parseFloat(lpa || "");
  const ctc = lpaNum * 100000;

  const isLPAValid = VALID_LPAS.includes(lpaNum);

  const defaultValues: SalaryInput = {
    ctc,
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

  const methods = useForm<SalaryInput>({ defaultValues });
  const mutation = useSalaryCalculation();

  // Auto-calculate on mount
  useEffect(() => {
    if (isLPAValid) {
      mutation.mutate(defaultValues);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!isLPAValid) {
    return <Navigate to="/" replace />;
  }

  const result = mutation.data;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* SEO Hero */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-3">
          <span className="text-primary">{lpa} LPA</span> In-Hand Salary in India
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Detailed breakdown of {lpa} LPA CTC: monthly take home, income tax,
          PF, and salary structure for FY 2024-25.
        </p>
      </div>

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit((data) => mutation.mutate(data))}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-1">
              <SalaryForm />
              <button
                type="submit"
                disabled={mutation.isPending}
                className="w-full mt-4 py-3 px-6 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg shadow-md transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {mutation.isPending ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Calculating...</>
                ) : (
                  <><Calculator className="w-5 h-5" /> Recalculate</>
                )}
              </button>
            </div>

            <div className="lg:col-span-2">
              {result ? (
                <SalaryResult result={result} />
              ) : (
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 text-center">
                  <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
                </div>
              )}
            </div>
          </div>
        </form>
      </FormProvider>

      {result && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <TaxBreakdown result={result} />
            <CTCPieChart result={result} />
          </div>
          <div className="mb-6">
            <MonthlyBarChart result={result} />
          </div>
        </>
      )}

      {/* SEO Content */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 prose dark:prose-invert max-w-none">
        <h2>{lpa} LPA Salary Breakdown India</h2>
        <p>
          A CTC of {lpa} LPA (₹{ctc.toLocaleString("en-IN")}) is one of the common salary
          packages offered by Indian IT companies, startups, and mid-size
          organizations. Your in-hand salary depends on multiple factors including
          tax regime, PF contributions, professional tax (state-specific), and
          bonuses.
        </p>
        {result && (
          <p>
            With a {lpa} LPA CTC under the new tax regime, you can expect an
            approximate monthly take-home salary of{" "}
            <strong>{result.monthly_take_home.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</strong> and
            yearly in-hand of{" "}
            <strong>{result.yearly_take_home.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</strong>.
          </p>
        )}
        <h3>How is {lpa} LPA calculated?</h3>
        <p>
          From your CTC, the employer's PF contribution (12% of basic salary)
          and bonus are subtracted to arrive at gross salary. From gross salary,
          employee PF, professional tax, and income tax are deducted to get your
          net take-home salary.
        </p>
      </div>
    </div>
  );
}
