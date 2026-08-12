import { useState } from "react";

interface ExpenseFilterProps {
  onFilterChange: (
    filter: "today" | "week" | "month" | "custom",
    startDate?: string,
    endDate?: string
  ) => void;
}

function ExpenseFilter({ onFilterChange }: ExpenseFilterProps) {
  const [activeFilter, setActiveFilter] = useState<
    "today" | "week" | "month" | "custom"
  >("today");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleFilterClick = (
    filter: "today" | "week" | "month" | "custom"
  ) => {
    setActiveFilter(filter);

    if (filter !== "custom") {
      onFilterChange(filter);
    }
  };

  const handleCustomFilter = () => {
    if (!startDate || !endDate) {
      return;
    }

    onFilterChange("custom", startDate, endDate);
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm mb-8">

      <h2 className="text-lg font-semibold mb-4">
        Expense Summary
      </h2>

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-3">

        <button
          onClick={() => handleFilterClick("today")}
          className={`px-4 py-2 rounded-lg ${
            activeFilter === "today"
              ? "bg-black text-white"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          Today
        </button>

        <button
          onClick={() => handleFilterClick("week")}
          className={`px-4 py-2 rounded-lg ${
            activeFilter === "week"
              ? "bg-black text-white"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          This Week
        </button>

        <button
          onClick={() => handleFilterClick("month")}
          className={`px-4 py-2 rounded-lg ${
            activeFilter === "month"
              ? "bg-black text-white"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          This Month
        </button>

        <button
          onClick={() => handleFilterClick("custom")}
          className={`px-4 py-2 rounded-lg ${
            activeFilter === "custom"
              ? "bg-black text-white"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          Custom
        </button>

      </div>

      {/* Custom date selection */}
      {activeFilter === "custom" && (
        <div className="mt-5 flex flex-wrap gap-4 items-end">

          <div>
            <label className="block text-sm font-medium mb-2">
              From
            </label>

            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="border rounded-lg p-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              To
            </label>

            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="border rounded-lg p-2"
            />
          </div>

          <button
            onClick={handleCustomFilter}
            className="bg-black text-white px-5 py-2 rounded-lg"
          >
            Apply
          </button>

        </div>
      )}

    </div>
  );
}

export default ExpenseFilter;