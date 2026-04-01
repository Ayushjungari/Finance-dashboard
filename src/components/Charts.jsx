import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const Charts = () => {
  const { transactions } = useContext(AppContext);

  // Line Chart Data
  const lineData = transactions.map((t) => ({
    date: t.date,
    amount: t.amount,
  }));

  // Pie Chart Data
  const categoryMap = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const pieData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  const COLORS = ["#ef4444", "#f97316", "#3b82f6", "#10b981"];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      {/* Line Chart */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="mb-2 font-semibold">
          Spending Trend
        </h2>

        <LineChart width={400} height={250} data={lineData}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" stroke="#3b82f6" />
        </LineChart>
      </div>

      {/* Pie Chart */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="mb-2 font-semibold">
          Expense Breakdown
        </h2>

        <PieChart width={400} height={250}>
          <Pie
            data={pieData}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
          >
            {pieData.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Legend />
        </PieChart>
      </div>

    </div>
  );
};

export default Charts;