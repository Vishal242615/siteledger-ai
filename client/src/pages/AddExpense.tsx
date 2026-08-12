import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function AddExpense() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");

  const handleSave = () => {
    const expense = {
      id: Date.now(),
      siteId: id,
      amount: Number(amount),
      type,
      category,
      date,
      description,
      paymentMethod,
    };

    const existingExpenses = JSON.parse(
      localStorage.getItem("expenses") || "[]"
    );

    existingExpenses.push(expense);

    localStorage.setItem(
      "expenses",
      JSON.stringify(existingExpenses)
    );

    alert("Expense saved successfully!");

    navigate(`/sites/${id}`);
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-2">
        Add Expense
      </h1>

      <p className="text-gray-500 mb-8">
        Site ID: {id}
      </p>

      <div className="bg-white p-6 rounded-xl shadow space-y-5">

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

        <div>
          <label className="block font-semibold mb-2">
            Payment Method
          </label>

          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option value="">Select payment method</option>
            <option value="cash">Cash</option>
            <option value="upi">UPI</option>
            <option value="bank">Bank Transfer</option>
            <option value="card">Card</option>
          </select>
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-black text-white py-3 rounded-lg font-semibold"
        >
          Save Expense
        </button>

      </div>
    </div>
  );
}

export default AddExpense;