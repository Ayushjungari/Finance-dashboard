import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import SummaryCards from "../components/SummaryCards";
import Charts from "../components/Charts";
import TransactionTable from "../components/TransactionTable";
import Filters from "../components/Filters";
import RoleSwitcher from "../components/RoleSwitcher";
import Insights from "../components/Insights";
import { motion } from "framer-motion";

const Dashboard = () => {
  const { darkMode } = useContext(AppContext);

return (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className={
      darkMode
        ? "min-h-screen bg-gray-900 text-white"
        : "min-h-screen bg-gray-50 text-black"
    }
  >
    <div className="w-full px-4 md:px-8 py-6 space-y-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">

        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          Finance Dashboard
        </h1>

        <div className="flex gap-3">
          <RoleSwitcher />
        </div>

      </div>

      {/* Sections */}
      <SummaryCards />
      <Charts />
      <Filters />
      <TransactionTable />
      <Insights />

    </div>
  </motion.div>
);
};

export default Dashboard;