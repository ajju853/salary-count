export default function TaxGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        Income Tax Guide — FY 2024-25
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Everything you need to know about Indian income tax slabs, deductions,
        and regimes.
      </p>

      {/* New Regime */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          🆕 New Tax Regime (FY 2024-25)
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          The new regime is the default from FY 2023-24 onwards. It offers
          lower tax rates but most deductions and exemptions are NOT available.
          Standard deduction of ₹75,000 is allowed.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-2 px-3 font-semibold text-gray-700 dark:text-gray-300">
                  Income Range
                </th>
                <th className="text-left py-2 px-3 font-semibold text-gray-700 dark:text-gray-300">
                  Tax Rate
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Up to ₹4,00,000", "Nil"],
                ["₹4,00,001 – ₹8,00,000", "5%"],
                ["₹8,00,001 – ₹12,00,000", "10%"],
                ["₹12,00,001 – ₹16,00,000", "15%"],
                ["₹16,00,001 – ₹20,00,000", "20%"],
                ["₹20,00,001 – ₹24,00,000", "25%"],
                ["Above ₹24,00,000", "30%"],
              ].map(([range, rate]) => (
                <tr key={range} className="border-b border-gray-100 dark:border-gray-700">
                  <td className="py-2 px-3 text-gray-600 dark:text-gray-400">{range}</td>
                  <td className="py-2 px-3 font-medium text-gray-900 dark:text-white">{rate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Section 87A rebate: If total taxable income ≤ ₹7,00,000, full tax rebate up to ₹25,000. Plus 4% Health & Education Cess on tax.
        </p>
      </div>

      {/* Old Regime */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          🏛️ Old Tax Regime (FY 2024-25)
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          You must actively opt for the old regime. It has higher tax rates but
          allows deductions like 80C, 80D, HRA, LTA, home loan interest, etc.
          Standard deduction: ₹50,000.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-2 px-3 font-semibold text-gray-700 dark:text-gray-300">
                  Income Range
                </th>
                <th className="text-left py-2 px-3 font-semibold text-gray-700 dark:text-gray-300">
                  Tax Rate
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Up to ₹2,50,000", "Nil"],
                ["₹2,50,001 – ₹5,00,000", "5%"],
                ["₹5,00,001 – ₹10,00,000", "20%"],
                ["Above ₹10,00,000", "30%"],
              ].map(([range, rate]) => (
                <tr key={range} className="border-b border-gray-100 dark:border-gray-700">
                  <td className="py-2 px-3 text-gray-600 dark:text-gray-400">{range}</td>
                  <td className="py-2 px-3 font-medium text-gray-900 dark:text-white">{rate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Section 87A rebate: If taxable income ≤ ₹5,00,000, tax rebate up to ₹12,500. Plus 4% Health & Education Cess.
        </p>
      </div>

      {/* Key Deductions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          📋 Key Deductions (Old Regime Only)
        </h2>
        <div className="space-y-3 text-sm">
          {[
            ["Section 80C", "₹1,50,000", "PF, ELSS, PPF, LIC, NSC, Tuition Fees"],
            ["Section 80D", "₹25,000 – ₹75,000", "Health Insurance Premium"],
            ["Section 80CCD(1B)", "₹50,000", "NPS (additional over 80C)"],
            ["Section 24(b)", "₹2,00,000", "Home Loan Interest"],
            ["HRA Exemption", "Varies", "Based on rent, basic salary, city"],
            ["LTA", "Actuals", "Leave Travel Allowance (2 trips in 4 years)"],
            ["Standard Deduction", "₹50,000", "Flat deduction from salary"],
          ].map(([section, limit, desc]) => (
            <div key={section} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
              <span className="font-semibold text-primary w-40 flex-shrink-0">
                {section}
              </span>
              <span className="text-gray-500 w-40 flex-shrink-0">Max: {limit}</span>
              <span className="text-gray-600 dark:text-gray-400">{desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Which Regime */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          🤔 Which Regime to Choose?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h3 className="font-semibold text-primary mb-2">Choose New Regime if:</h3>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• You have minimal investments/deductions</li>
              <li>• You don't own a house with home loan</li>
              <li>• Your employer NPS contribution is small</li>
              <li>• You live in a state with no professional tax</li>
              <li>• You prefer simplicity and lower tax rates</li>
            </ul>
          </div>
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <h3 className="font-semibold text-success mb-2">Choose Old Regime if:</h3>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• You invest heavily in 80C instruments</li>
              <li>• You pay significant home loan interest</li>
              <li>• You claim HRA exemption on rent</li>
              <li>• You have health insurance (80D)</li>
              <li>• Total deductions exceed ₹3.75 lakh+</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
