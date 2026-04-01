import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const SummaryCards = () => {
  const { transactions } = useContext(AppContext);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expenses;

  const cardStyle =
    "p-4 rounded-xl shadow transition-all duration-300 hover:scale-[1.02]";

  return (
    <>
      <div className={`${cardStyle} bg-white dark:bg-gray-800`}>
        <p className="text-gray-500 dark:text-gray-400">Total Balance</p>
        <h2 className="text-xl font-bold dark:text-white">₹ {balance}</h2>
      </div>

      <div className={`${cardStyle} bg-white dark:bg-gray-800`}>
        <p className="text-gray-500 dark:text-gray-400">Income</p>
        <h2 className="text-xl font-bold text-green-500">₹ {income}</h2>
      </div>

      <div className={`${cardStyle} bg-white dark:bg-gray-800`}>
        <p className="text-gray-500 dark:text-gray-400">Expenses</p>
        <h2 className="text-xl font-bold text-red-500">₹ {expenses}</h2>
      </div>
    </>
  );
};

export default SummaryCards;