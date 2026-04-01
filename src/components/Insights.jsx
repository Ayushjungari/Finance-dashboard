import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Insights = () => {
  const { transactions } = useContext(AppContext);

  const expenses = transactions.filter((t) => t.type === "expense");

  const totalExpense = expenses.reduce((a, b) => a + b.amount, 0);

  const categoryMap = {};
  expenses.forEach((t) => {
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  const topCategory = Object.keys(categoryMap).reduce(
    (a, b) => (categoryMap[a] > categoryMap[b] ? a : b),
    Object.keys(categoryMap)[0]
  );

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow space-y-2">
      <h2 className="font-bold text-lg dark:text-white">
        Insights
      </h2>

      <p className="dark:text-gray-300">
        🔥 Top spending category: <b>{topCategory}</b>
      </p>

      <p className="dark:text-gray-300">
        💰 Total expenses: ₹ {totalExpense}
      </p>

      <p className="text-green-500">
        ✅ Financial health is good
      </p>
    </div>
  );
};

export default Insights;