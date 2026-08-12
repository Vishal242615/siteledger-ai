import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditExpense() {
  const { id, expenseId } = useParams();
  const navigate = useNavigate();

  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");

  // Load the existing expense
  useEffect(() => {
    const savedExpenses = JSON.parse(
      localStorage.getItem("expenses") || "[]"
    );

    const expense = savedExpenses.find(
      (item: any) =>
        String(item.id) === String(expenseId) &&
        String(item.siteId) === String(id)
    );

    if (!expense) {
      alert("Expense not found");
      navigate(`/sites/${id}`);
      return;
    }

    setAmount(String(expense.amount || ""));
    setType(expense.type || "");
    setCategory(expense.category || "");
    setDate(expense.date || "");
    setDescription(expense.description || "");
    setPaymentMethod(expense.paymentMethod || "");
  }, [expenseId, id, navigate]);

  // Save updated expense
  const handleUpdate = () => {
    if (!amount || !type || !category || !date) {
      alert("Please fill all required fields");
      return;
    }

    const savedExpenses = JSON.parse(
      localStorage.getItem("expenses") || "[]"
    );

    const updatedExpenses = savedExpenses.map((expense: any) => {
      if (
        String(expense.id) === String(expenseId) &&
        String(expense.siteId) === String(id)
      ) {
        return {
          ...expense,
          amount: Number(amount),
          type,
          category,
          date,
          description,
          paymentMethod,
        };
      }

      return expense;
    });

    localStorage.setItem(
      "expenses",
      JSON.stringify(updatedExpenses)
    );

    alert("Expense updated successfully!");

    navigate(`/sites/${id}`);
  };

  return (
    <div className="max-w-3xl mx-auto p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">
          Edit Expense
        </h1>

        <p className="text-gray-500 mt-2">
          Site ID: {id}
        </p>
      </div>

      {/* Form */}
      <div className="bg-white p-6 rounded-xl shadow space-y-5">

        {/* Amount */}
        <div>
          <label className="block font-semibold mb-2">
            Amount
          </label>

          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Expense Type */}
        <div>
          <label className="block font-semibold mb-2">
            Expense Type
          </label>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option value="">Select type</option>
            <option value="labour">Labour</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="block font-semibold mb-2">
            Category
          </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option value="">Select category</option>
            <option value="materials">Materials</option>
            <option value="transport">Transport</option>
            <option value="equipment">Equipment</option>
            <option value="food">Food</option>
            <option value="salary">Salary</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Date */}
        <div>
          <label className="block font-semibold mb-2">
            Date
          </label>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block font-semibold mb-2">
            Description
          </label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What was this expense for?"
            className="w-full border rounded-lg p-3"
            rows={3}
          />
        </div>

        {/* Payment Method */}
        <div>
          <label className="block font-semibold mb-2">
            Payment Method
          </label>

          <select
            value={paymentMethod}
            onChange={(e) =>
              setPaymentMethod(e.target.value)
            }
            className="w-full border rounded-lg p-3"
          >
            <option value="">
              Select payment method
            </option>

            <option value="cash">
              Cash
            </option>

            <option value="upi">
              UPI
            </option>

            <option value="bank">
              Bank Transfer
            </option>

            <option value="card">
              Card
            </option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-3">

          <button
            onClick={handleUpdate}
            className="flex-1 bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800"
          >
            Save Changes
          </button>

          <button
            onClick={() => navigate(`/sites/${id}`)}
            className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300"
          >
            Cancel
          </button>

        </div>

      </div>
    </div>
  );
}

export default EditExpense;