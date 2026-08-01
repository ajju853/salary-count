import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { SalaryResult } from "../types";

interface Props {
  result: SalaryResult;
}

const COLORS = [
  "#2563eb", // take_home - blue
  "#dc2626", // tax - red
  "#f59e0b", // pf_employer - amber
  "#f97316", // pf_employee - orange
  "#8b5cf6", // professional_tax - purple
  "#10b981", // bonus - green
  "#94a3b8", // other - gray
];

const RADIAN = Math.PI / 180;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function renderCustomLabel(props: any) {
  const { cx, cy, midAngle, innerRadius, outerRadius, percent } = props;
  if (percent == null || cx == null) return null;

  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  if (percent < 0.05) return null;

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={12}
      fontWeight="bold"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

export default function CTCPieChart({ result }: Props) {
  const { ctc_breakdown } = result;

  const data = [
    { name: "Take Home", value: ctc_breakdown.take_home },
    { name: "Income Tax", value: ctc_breakdown.tax },
    { name: "Employer PF", value: ctc_breakdown.pf_employer },
    { name: "Employee PF", value: ctc_breakdown.pf_employee },
    { name: "Prof. Tax", value: ctc_breakdown.professional_tax },
    { name: "Bonus", value: ctc_breakdown.bonus },
    { name: "Other", value: ctc_breakdown.other },
  ].filter((item) => item.value > 0);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        📊 CTC Breakdown
      </h2>
      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomLabel}
              outerRadius={120}
              innerRadius={60}
              dataKey="value"
              strokeWidth={2}
            >
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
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
            <Legend
              wrapperStyle={{ fontSize: "13px" }}
              formatter={(value) => (
                <span className="text-gray-700 dark:text-gray-300">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
