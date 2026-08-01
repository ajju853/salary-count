import { Link } from "react-router-dom";
import { Calculator, Info, History } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 no-underline">
            <Calculator className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              SalaryCalc
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className="text-gray-600 hover:text-primary font-medium no-underline"
            >
              Calculator
            </Link>
            <Link
              to="/history"
              className="text-gray-600 hover:text-primary font-medium no-underline flex items-center gap-1"
            >
              <History className="w-4 h-4" /> History
            </Link>
            <Link
              to="/tax-guide"
              className="text-gray-600 hover:text-primary font-medium no-underline flex items-center gap-1"
            >
              <Info className="w-4 h-4" /> Tax Guide
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200 dark:border-gray-700 pt-2">
            <Link
              to="/"
              className="block py-2 text-gray-600 hover:text-primary no-underline"
              onClick={() => setMobileOpen(false)}
            >
              Calculator
            </Link>
            <Link
              to="/history"
              className="block py-2 text-gray-600 hover:text-primary no-underline"
              onClick={() => setMobileOpen(false)}
            >
              History
            </Link>
            <Link
              to="/tax-guide"
              className="block py-2 text-gray-600 hover:text-primary no-underline"
              onClick={() => setMobileOpen(false)}
            >
              Tax Guide
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
