import { useState } from "react";

const faqs = [
  {
    q: "How is CTC different from in-hand salary?",
    a: "CTC (Cost to Company) is the total amount your employer spends on you, including PF contribution, insurance, and benefits. In-hand salary is what actually reaches your bank account after all deductions like PF, professional tax, and income tax.",
  },
  {
    q: "What is the new tax regime in India?",
    a: "The new tax regime (FY 2024-25) offers lower tax rates with fewer deductions. Standard deduction of ₹75,000 is allowed. Most exemptions like HRA, LTA, and 80C deductions are NOT available under the new regime. Tax slabs start at 0% up to ₹4 lakh, with rates of 5%, 10%, 15%, 20%, 25%, and 30% for higher brackets.",
  },
  {
    q: "How is basic salary calculated?",
    a: "Basic salary is typically 40-50% of CTC. We use 50% as the standard calculation. Basic salary determines HRA (House Rent Allowance), PF contributions, and other allowances.",
  },
  {
    q: "What is Professional Tax?",
    a: "Professional Tax is a state-level tax on salaried individuals. It varies by state — Maharashtra charges ₹200/month, Karnataka charges ₹200/month, while Delhi and UP have no professional tax. The maximum is ₹2,500/month across India.",
  },
  {
    q: "How is Provident Fund (PF) calculated?",
    a: "Both employer and employee contribute 12% of basic salary towards PF. Employee's contribution is deducted from salary. Employer's contribution is split: 8.33% goes to EPS (Pension Scheme) and the rest to EPF.",
  },
  {
    q: "Which tax regime should I choose?",
    a: "If you have significant deductions (home loan interest under ₹80C, HRA exemption, etc.), the old regime may save more tax. If you have minimal investments and live in a low-professional-tax state, the new regime with lower slab rates is usually better. Use our calculator to compare!",
  },
  {
    q: "Is this calculator accurate?",
    a: "This calculator provides estimates based on standard Indian salary structures and FY 2024-25 tax rules. Actual figures may vary based on your company's salary structure, actual investments, and specific exemptions. For official tax filing, consult a CA or use the Income Tax Portal.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
        ❓ Frequently Asked Questions
      </h2>
      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex justify-between items-center p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <span className="font-medium text-gray-900 dark:text-white pr-4">
                {faq.q}
              </span>
              <svg
                className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                  openIndex === i ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openIndex === i && (
              <div className="px-4 pb-4 text-gray-600 dark:text-gray-400">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
