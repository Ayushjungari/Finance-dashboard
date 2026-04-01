import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Filters = () => {
  const { filter, setFilter } = useContext(AppContext);

  return (
    <div className="flex gap-4">

      <select
  value={filter}
  onChange={(e) => setFilter(e.target.value)}
  className="px-3 py-2 rounded border
  bg-white text-black
  dark:bg-gray-700 dark:text-white dark:border-gray-600"
>
  <option value="all">All</option>
  <option value="income">Income</option>
  <option value="expense">Expense</option>
    </select>

    </div>
  );
};

export default Filters;