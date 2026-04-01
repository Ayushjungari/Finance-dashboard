import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const TransactionTable = () => {
  const { transactions, setTransactions, filter, role, darkMode } =
    useContext(AppContext);

  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    date: "",
    category: "",
    type: "expense",
    amount: "",
  });

  // 🔍 Filtering
  const filteredData = transactions.filter((t) => {
    const matchFilter = filter === "all" || t.type === filter;

    const matchSearch = t.category
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchFilter && matchSearch;
  });

  // ➕ Add Transaction
  const addTransaction = () => {
    if (!form.date || !form.category || !form.amount) {
      alert("Fill all fields");
      return;
    }

    setTransactions((prev) => [
      ...prev,
      {
        ...form,
        amount: Number(form.amount),
      },
    ]);

    // reset form
    setForm({
      date: "",
      category: "",
      type: "expense",
      amount: "",
    });
  };

  // 📤 Export CSV
  const exportCSV = () => {
    const headers = ["Date", "Category", "Type", "Amount"];

    const rows = transactions.map((t) => [
      t.date,
      t.category,
      t.type,
      t.amount,
    ]);

    let csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((e) => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "transactions.csv";
    link.click();
  };

  return (
    <div
      className={`p-4 rounded-xl shadow ${
        darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
      }`}
    >
      {/* ➕ FORM */}
      {role === "admin" && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            <input
              type="date"
              value={form.date}
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
              className={`p-2 rounded border ${
                darkMode
                  ? "bg-gray-700 text-white border-gray-600"
                  : "bg-white text-black border-gray-300"
              }`}
            />

            <input
              type="text"
              placeholder="Category"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
              className={`p-2 rounded border ${
                darkMode
                  ? "bg-gray-700 text-white border-gray-600"
                  : "bg-white text-black border-gray-300"
              }`}
            />

            <select
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value })
              }
              className={`p-2 rounded border ${
                darkMode
                  ? "bg-gray-700 text-white border-gray-600"
                  : "bg-white text-black border-gray-300"
              }`}
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <input
              type="number"
              placeholder="Amount"
              value={form.amount}
              onChange={(e) =>
                setForm({ ...form, amount: e.target.value })
              }
              className={`p-2 rounded border ${
                darkMode
                  ? "bg-gray-700 text-white border-gray-600"
                  : "bg-white text-black border-gray-300"
              }`}
            />
          </div>

          <button
            onClick={addTransaction}
            className="mb-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            + Add Transaction
          </button>
        </>
      )}

      {/* 🔍 Search + Export */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-3">
        <button
          onClick={exportCSV}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
        >
          Export
        </button>

        <input
          type="text"
          placeholder="Search by category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`p-2 border rounded w-full md:w-1/3 ${
            darkMode
              ? "bg-gray-700 text-white border-gray-600"
              : "bg-white text-black border-gray-300"
          }`}
        />
      </div>

      {/* 📊 TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Date</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
            <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.map((t, i) => (
  <tr key={i} className="border-b">
    <td className="py-2">{t.date}</td>
    <td>{t.category}</td>
    <td className={t.type === "income" ? "text-green-500" : "text-red-500"}>
      {t.type}
    </td>
    <td>₹ {t.amount}</td>

    <td>
      <button
        onClick={() =>
          setTransactions((prev) =>
            prev.filter((_, index) => index !== i)
          )
        }
        className="text-red-500"
      >
        Delete
            </button>
            </td>
            </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;