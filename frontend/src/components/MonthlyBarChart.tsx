import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { SalaryResult } from "../types";

interface Props {
  result: SalaryResult;
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export default function MonthlyBarChart({ result }: Props) {
  const { monthly_breakdown } = result;

  const data = MONTHS.map((month) => ({
    name: month,
    "Take Home": monthly_breakdown.take_home,
    "Tax": monthly_breakdown.tax,
    "PF": monthly_breakdown.pf,
    "Prof Tax": monthly_breakdown.pt,
  }));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        📈 Monthly Salary Breakdown
      </h2>
      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis
              tickFormatter={(val: number) =>
                `₹${(val / 1000).toFixed(0)}K`
              }
              tick={{ fontSize: 12 }}
            />
            <Tooltip
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              formatter={(value: any) =>
                `₹${Number(value).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`
              }
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
              }}
            />
            <Legend wrapperStyle={{ fontSize: "13px" }} />
            <Bar dataKey="Take Home" fill="#2563eb" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Tax" fill="#dc2626" radius={[4, 4, 0, 0]} />
            <Bar dataKey="PF" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Prof Tax" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
