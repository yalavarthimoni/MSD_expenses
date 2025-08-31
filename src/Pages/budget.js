import React, { useState, useEffect } from "react";

const Budget = () => {
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [budgets, setBudgets] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("budgets")) || [];
    setBudgets(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("budgets", JSON.stringify(budgets));
  }, [budgets]);

  const addBudget = () => {
    if (!category || !amount || isNaN(amount) || Number(amount) <= 0) {
      alert("Please enter valid category and amount.");
      return;
    }
    const newBudget = { category, amount: parseFloat(amount) };
    setBudgets([...budgets, newBudget]);
    setCategory("");
    setAmount("");
  };

  const deleteBudget = (index) => {
    const updated = [...budgets];
    updated.splice(index, 1);
    setBudgets(updated);
  };

  return (
    <div className="container">
      <h2>Set Your Budgets</h2>
      <div className="card">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Utilities">Utilities</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Other">Other</option>
        </select>
        <input
          type="number"
          placeholder="Amount (INR)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={addBudget}>Add Budget</button>
      </div>

      <h3>Budgets</h3>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Budget (INR)</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {budgets.map((b, idx) => (
            <tr key={idx}>
              <td>{b.category}</td>
              <td>₹{b.amount.toFixed(2)}</td>
              <td>
                <button onClick={() => deleteBudget(idx)}>Delete</button>
              </td>
            </tr>
          ))}
          {budgets.length === 0 && (
            <tr>
              <td colSpan="3">No budgets set yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Budget;
