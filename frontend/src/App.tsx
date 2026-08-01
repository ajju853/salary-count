import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CalculatorPage from "./pages/CalculatorPage";
import HistoryPage from "./pages/HistoryPage";
import TaxGuidePage from "./pages/TaxGuidePage";
import SEOSalaryPage from "./pages/SEOSalaryPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-surface dark:bg-surface-dark">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<CalculatorPage />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="/tax-guide" element={<TaxGuidePage />} />
              <Route path="/salary/:lpa" element={<SEOSalaryPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
