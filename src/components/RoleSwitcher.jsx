import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const RoleSwitcher = () => {
  const { role, setRole, darkMode, setDarkMode } =
    useContext(AppContext);

  return (
    <div className="flex gap-2 items-center">

      {/* Role Dropdown */}
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="px-3 py-1 rounded border
        bg-white text-black
        dark:bg-gray-700 dark:text-white dark:border-gray-600"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      {/* Dark Mode Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="px-3 py-1 rounded border
        bg-white text-black
        dark:bg-gray-700 dark:text-white dark:border-gray-600"
      >
        {darkMode ? "Light" : "Dark"}
      </button>

    </div>
  );
};

export default RoleSwitcher;