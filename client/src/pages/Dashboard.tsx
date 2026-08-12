import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { sites } from "../services/siteService";
import ExpenseFilter from "../components/ExpenseFilter";

function Dashboard() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [allSites, setAllSites] = useState<any[]>([]);
  const [filteredExpenses, setFilteredExpenses] = useState<any[]>([]);

  useEffect(() => {
  const savedExpenses = JSON.parse(
    localStorage.getItem("expenses") || "[]"
  );

  setExpenses(savedExpenses);
  setFilteredExpenses(savedExpenses);

  const savedSites = JSON.parse(
    localStorage.getItem("sites") || "[]"
  );

  setAllSites([
    ...sites,
    ...savedSites,
  ]);
}, []);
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
  }

  else if (filter === "week") {
    start = new Date(today);

    start.setDate(
      today.getDate() - today.getDay()
    );

    end = new Date(today);
    end.setHours(23, 59, 59, 999);
  }

  else if (filter === "month") {
    start = new Date(
      today.getFullYear(),
      today.getMonth(),
      1
    );

    end = new Date(today);
    end.setHours(23, 59, 59, 999);
  }

  else {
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

  const filtered = expenses.filter((expense) => {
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
  });

  setFilteredExpenses(filtered);
};

  // Get today's date
  const today = new Date();

  const startOfToday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  // Start of this week
  const startOfWeek = new Date(startOfToday);
  startOfWeek.setDate(
    startOfToday.getDate() - startOfToday.getDay()
  );

  // Start of this month
  const startOfMonth = new Date(
    today.getFullYear(),
    today.getMonth(),
    1
  );

  // Calculate expense totals
  const todayExpense = expenses
    .filter((expense) => {
      const expenseDate = new Date(
        `${expense.date}T00:00:00`
      );

      return expenseDate >= startOfToday;
    })
    .reduce(
      (total, expense) =>
        total + Number(expense.amount || 0),
      0
    );

  const weeklyExpense = expenses
    .filter((expense) => {
      const expenseDate = new Date(
        `${expense.date}T00:00:00`
      );

      return expenseDate >= startOfWeek;
    })
    .reduce(
      (total, expense) =>
        total + Number(expense.amount || 0),
      0
    );

  const monthlyExpense = expenses
    .filter((expense) => {
      const expenseDate = new Date(
        `${expense.date}T00:00:00`
      );

      return expenseDate >= startOfMonth;
    })
    .reduce(
      (total, expense) =>
        total + Number(expense.amount || 0),
      0
    );

  // Labour expenses
  const labourExpense = expenses
    .filter((expense) => expense.type === "labour")
    .reduce(
      (total, expense) =>
        total + Number(expense.amount || 0),
      0
    );

  // Other expenses
  const otherExpense = expenses
    .filter((expense) => expense.type === "other")
    .reduce(
      (total, expense) =>
        total + Number(expense.amount || 0),
      0
    );

  return (
    <div className="p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Overview of your construction expenses
        </p>
        <div className="mt-6">
  <ExpenseFilter
    onFilterChange={handleFilterChange}
  />
</div>
      </div>

      {/* Main Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Today */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold text-gray-700">
            Today's Expense
          </h2>

          <p className="text-3xl font-bold mt-3">
            ₹{todayExpense}
          </p>
        </div>

        {/* Week */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold text-gray-700">
            This Week
          </h2>

          <p className="text-3xl font-bold mt-3">
            ₹{weeklyExpense}
          </p>
        </div>

        {/* Month */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold text-gray-700">
            This Month
          </h2>

          <p className="text-3xl font-bold mt-3">
            ₹{monthlyExpense}
          </p>
        </div>

      </div>

      {/* Labour / Other */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold text-gray-700">
            Labour Expenses
          </h2>

          <p className="text-3xl font-bold mt-3">
            ₹{labourExpense}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold text-gray-700">
            Other Expenses
          </h2>

          <p className="text-3xl font-bold mt-3">
            ₹{otherExpense}
          </p>
        </div>

      </div>

      {/* Sites */}
<div className="mt-10">

  <h2 className="text-2xl font-bold mb-5">
    Your Construction Sites
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

    {allSites.map((site) => {

      // Expenses belonging to this site
      const siteExpenses = expenses.filter(
        (expense) =>
          String(expense.siteId) ===
          String(site.id)
      );

      // Total expenses
      const siteTotal = siteExpenses.reduce(
        (total, expense) =>
          total + Number(expense.amount || 0),
        0
      );

      // Labour expenses
      const siteLabour = siteExpenses
        .filter(
          (expense) =>
            expense.type === "labour"
        )
        .reduce(
          (total, expense) =>
            total + Number(expense.amount || 0),
          0
        );

      // Other expenses
      const siteOther = siteExpenses
        .filter(
          (expense) =>
            expense.type === "other"
        )
        .reduce(
          (total, expense) =>
            total + Number(expense.amount || 0),
          0
        );

      return (
        <div
          key={site.id}
          className="bg-white p-6 rounded-xl shadow"
        >

          {/* Site Name */}
          <h3 className="text-xl font-bold">
            {site.name}
          </h3>

          {/* Location */}
          <p className="text-gray-500 mt-1">
            📍 {site.location}
          </p>

          {/* Total */}
          <div className="mt-5">
            <p className="text-sm text-gray-500">
              Total Expenses
            </p>

            <p className="text-3xl font-bold">
              ₹{siteTotal}
            </p>
          </div>

          {/* Labour / Other */}
          <div className="grid grid-cols-2 gap-4 mt-5">

            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-sm text-gray-500">
                Labour
              </p>

              <p className="font-bold mt-1">
                ₹{siteLabour}
              </p>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-sm text-gray-500">
                Other
              </p>

              <p className="font-bold mt-1">
                ₹{siteOther}
              </p>
            </div>

          </div>

          {/* View Site */}
          <Link
            to={`/sites/${site.id}`}
            className="block text-center mt-5 bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800"
          >
            View Site
          </Link>

        </div>
      );
    })}

  </div>

</div>
      {/* Recent Expenses */}
<div className="mt-10">

  <div className="flex justify-between items-center mb-5">
    <h2 className="text-2xl font-bold">
      Recent Expenses
    </h2>
  </div>

  {expenses.length === 0 ? (
    <div className="bg-white p-8 rounded-xl shadow text-center">
      <p className="text-gray-500">
        No expenses added yet.
      </p>
    </div>
  ) : (
    <div className="space-y-4">

      {expenses
        .slice()
        .sort(
          (a, b) =>
            new Date(b.date).getTime() -
            new Date(a.date).getTime()
        )
        .slice(0, 5)
        .map((expense) => {

          const site = sites.find(
            (site) =>
              String(site.id) ===
              String(expense.siteId)
          );

          return (
            <div
              key={expense.id}
              className="bg-white p-5 rounded-xl shadow flex justify-between items-center"
            >

              <div>

                <h3 className="font-semibold text-lg capitalize">
                  {expense.category ||
                    expense.type ||
                    "Expense"}
                </h3>

                <p className="text-gray-500">
                  {site?.name || "Unknown Site"}
                </p>

                <div className="flex gap-4 mt-2 text-sm text-gray-400">

                  <span>
                    Date: {expense.date}
                  </span>

                  {expense.paymentMethod && (
                    <span className="capitalize">
                      Payment: {expense.paymentMethod}
                    </span>
                  )}

                </div>

              </div>

              <p className="text-xl font-bold">
                ₹{Number(expense.amount || 0)}
              </p>

            </div>
          );
        })}

    </div>
  )}

</div>

    </div>
  );
}

export default Dashboard;