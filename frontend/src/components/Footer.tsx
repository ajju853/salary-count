export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              SalaryCalc India
            </h3>
            <p className="text-gray-500 text-sm">
              Free Indian salary calculator with accurate tax calculations for
              FY 2024-25. Calculate your in-hand salary from CTC instantly.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              Quick Links
            </h4>
            <ul className="space-y-1 text-sm">
              <li>
                <a href="/salary/10-lpa" className="text-primary hover:underline">
                  10 LPA Salary
                </a>
              </li>
              <li>
                <a href="/salary/12-lpa" className="text-primary hover:underline">
                  12 LPA Salary
                </a>
              </li>
              <li>
                <a href="/salary/15-lpa" className="text-primary hover:underline">
                  15 LPA Salary
                </a>
              </li>
              <li>
                <a href="/salary/20-lpa" className="text-primary hover:underline">
                  20 LPA Salary
                </a>
              </li>
              <li>
                <a href="/salary/25-lpa" className="text-primary hover:underline">
                  25 LPA Salary
                </a>
              </li>
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              Coming Soon
            </h4>
            <ul className="space-y-1 text-sm text-gray-500">
              <li>Income Tax Calculator</li>
              <li>PF Calculator</li>
              <li>Gratuity Calculator</li>
              <li>Offer Comparison Tool</li>
              <li>HRA Exemption Calculator</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-500">
          <p>© {year} SalaryCalc India. All calculations are estimates. Consult a tax advisor for official figures.</p>
        </div>
      </div>
    </footer>
  );
}
