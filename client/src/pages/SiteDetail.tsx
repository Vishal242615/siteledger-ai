import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getSiteById } from "../services/siteService";
import ExpenseFilter from "../components/ExpenseFilter";

function SiteDetail() {
  const { id } = useParams();

  const [expenses, setExpenses] = useState<any[]>([]);
  const [filteredExpenses, setFilteredExpenses] = useState<any[]>([]);

  // Load expenses belonging only to this site
  useEffect(() => {
    const savedExpenses = JSON.parse(
      localStorage.getItem("expenses") || "[]"
    );

    const siteExpenses = savedExpenses.filter(
      (expense: any) =>
        String(expense.siteId) === String(id)
    );

    setExpenses(siteExpenses);
    setFilteredExpenses(siteExpenses);
  }, [id]);

  // Filter expenses
  const handleFilterChange = (
    filter: "today" | "week" | "month" | "custom",
    startDate?: string,
    endDate?: string
  ) => {
    const now = new Date();

    const today = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );

    let start: Date;
    let end: Date;

    if (filter === "today") {
      start = today;

      end = new Date(today);
      end.setHours(23, 59, 59, 999);
    } else if (filter === "week") {
      start = new Date(today);

      start.setDate(
        today.getDate() - today.getDay()
      );

      end = new Date(today);
      end.setHours(23, 59, 59, 999);
    } else if (filter === "month") {
      start = new Date(
        today.getFullYear(),
        today.getMonth(),
        1
      );

      end = new Date(today);
      end.setHours(23, 59, 59, 999);
    } else {
      if (!startDate || !endDate) {
        return;
      }

      start = new Date(
        `${startDate}T00:00:00`
      );

      end = new Date(
        `${endDate}T23:59:59`
      );
    }

    const filtered = expenses.filter(
      (expense) => {
        if (!expense.date) {
          return false;
        }

        const expenseDate = new Date(
          `${expense.date}T00:00:00`
        );

        return (
          expenseDate >= start &&
          expenseDate <= end
        );
      }
    );

    setFilteredExpenses(filtered);
  };

  // Delete expense
  const handleDeleteExpense = (expenseId: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) {
      return;
    }

    // Get all expenses from localStorage
    const savedExpenses = JSON.parse(
      localStorage.getItem("expenses") || "[]"
    );

    // Remove only the selected expense
    const updatedExpenses = savedExpenses.filter(
      (expense: any) =>
        expense.id !== expenseId
    );

    // Save updated expenses
    localStorage.setItem(
      "expenses",
      JSON.stringify(updatedExpenses)
    );

    // Get expenses for the current site
    const siteExpenses = updatedExpenses.filter(
      (expense: any) =>
        String(expense.siteId) === String(id)
    );

    // Update the page immediately
    setExpenses(siteExpenses);
    setFilteredExpenses(siteExpenses);
  };

  // Total expenses
  const totalExpenses = filteredExpenses.reduce(
    (total, expense) =>
      total + Number(expense.amount || 0),
    0
  );

  // Labour expenses
  const labourExpenses = filteredExpenses
    .filter(
      (expense) => expense.type === "labour"
    )
    .reduce(
      (total, expense) =>
        total + Number(expense.amount || 0),
      0
    );

  // Other expenses
  const otherExpenses = filteredExpenses
    .filter(
      (expense) => expense.type === "other"
    )
    .reduce(
      (total, expense) =>
        total + Number(expense.amount || 0),
      0
    );

  // Find current site
  const site = getSiteById(id || "");

  // If site does not exist
  if (!site) {
    return (
      <div className="p-8">

        <h1 className="text-3xl font-bold">
          Site not found
        </h1>

        <Link
          to="/sites"
          className="inline-block mt-6 bg-black text-white px-5 py-3 rounded-lg"
        >
          Back to Sites
        </Link>

      </div>
    );
  }

  return (
    <div className="p-6 md:p-10">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold text-gray-900">
            {site.name}
          </h1>

          <p className="text-gray-500 mt-2">
            📍 {site.location}
          </p>

          <span className="inline-block mt-3 px-4 py-2 rounded-full bg-green-100 text-green-700">
            {site.status}
          </span>

        </div>

        <Link
          to={`/sites/${id}/add-expense`}
          className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800"
        >
          + Add Expense
        </Link>

      </div>

      {/* Back button */}
      <div className="flex gap-6 mt-6">
  <Link
    to="/sites"
    className="text-blue-600 hover:underline"
  >
    ← Back to Sites
  </Link>

  <Link
    to="/"
    className="text-blue-600 hover:underline"
  >
    ← Back to Dashboard
  </Link>
</div>

      {/* Site Details */}
      <h2 className="text-3xl font-bold mt-8 mb-6">
        Site Details
      </h2>

      <p className="text-lg text-gray-600">
        Site ID: {id}
      </p>

      {/* Expense Filter */}
      <div className="mt-8">

        <ExpenseFilter
          onFilterChange={handleFilterChange}
        />

      </div>

      {/* Summary Cards */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Total Expenses */}
        <div className="p-6 rounded-xl shadow bg-white">

          <h2 className="text-lg font-semibold text-gray-700">
            Total Expenses
          </h2>

          <p className="text-3xl font-bold mt-2">
            ₹{totalExpenses}
          </p>

        </div>

        {/* Labour Expenses */}
        <div className="p-6 rounded-xl shadow bg-white">

          <h2 className="text-lg font-semibold text-gray-700">
            Labour Expenses
          </h2>

          <p className="text-3xl font-bold mt-2">
            ₹{labourExpenses}
          </p>

        </div>

        {/* Other Expenses */}
        <div className="p-6 rounded-xl shadow bg-white">

          <h2 className="text-lg font-semibold text-gray-700">
            Other Expenses
          </h2>

          <p className="text-3xl font-bold mt-2">
            ₹{otherExpenses}
          </p>

        </div>

      </div>

      {/* Expense History */}
      <div className="mt-10">

        <h2 className="text-2xl font-bold mb-5">
          Expense History
        </h2>

        {filteredExpenses.length === 0 ? (

          <div className="bg-white p-8 rounded-xl shadow text-center">

            <p className="text-gray-500">
              No expenses found for the selected period.
            </p>

            {expenses.length === 0 && (
              <Link
                to={`/sites/${id}/add-expense`}
                className="inline-block mt-4 bg-black text-white px-5 py-3 rounded-lg"
              >
                Add Your First Expense
              </Link>
            )}

          </div>

        ) : (

          <div className="space-y-4">

            {filteredExpenses.map(
              (expense) => (

                <div
                  key={expense.id}
                  className="bg-white p-5 rounded-xl shadow flex justify-between items-center"
                >

                  {/* Left side */}
                  <div>

                    <div className="flex items-center gap-3">

                      <h3 className="font-semibold text-lg capitalize">
                        {expense.category ||
                          expense.type ||
                          "Expense"}
                      </h3>

                      <span
                        className={`text-xs px-3 py-1 rounded-full ${
                          expense.type === "labour"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {expense.type || "other"}
                      </span>

                    </div>

                    <p className="text-gray-500 mt-1">
                      {expense.description ||
                        "No description"}
                    </p>

                    <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-400">

                      {expense.date && (
                        <span>
                          📅 {expense.date}
                        </span>
                      )}

                      {expense.paymentMethod && (
                        <span className="capitalize">
                          💳 {expense.paymentMethod}
                        </span>
                      )}

                    </div>

                  </div>

                  {/* Amount + Delete */}
                  <div className="flex items-center gap-4">

                    <p className="text-xl font-bold">
                      ₹{Number(expense.amount || 0)}
                    </p>
                    <Link
  to={`/sites/${id}/edit-expense/${expense.id}`}
  className="bg-blue-600 text-white px-4 py-2 rounded-lg"
>
  Edit
</Link>

                    <button
                      onClick={() =>
                        handleDeleteExpense(
                          expense.id
                        )
                      }
                      className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </div>

    </div>
  );
}

export default SiteDetail;