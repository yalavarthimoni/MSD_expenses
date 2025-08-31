import React, { useState, useEffect } from "react";

const Income = () => {
  const [source, setSource] = useState("");
  const [amount, setAmount] = useState("");
  const [incomeSources, setIncomeSources] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("incomeSources")) || [];
    setIncomeSources(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("incomeSources", JSON.stringify(incomeSources));
  }, [incomeSources]);

  const addIncome = () => {
    if (!source || !amount || isNaN(amount) || Number(amount) <= 0) {
      alert("Please enter valid source and amount.");
      return;
    }
    const newIncome = { source, amount: parseFloat(amount) };
    setIncomeSources([...incomeSources, newIncome]);
    setSource("");
    setAmount("");
  };

  const deleteIncome = (index) => {
    const updated = [...incomeSources];
    updated.splice(index, 1);
    setIncomeSources(updated);
  };

  return (
    <div className="container">
      <h2>Set Your Monthly Income</h2>
      <div className="card">
        <input
          type="text"
          placeholder="Income Source (e.g., Salary)"
          value={source}
          onChange={(e) => setSource(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount (INR)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={addIncome}>Add Income Source</button>
      </div>

      <h3>Income Sources</h3>
      <table>
        <thead>
          <tr>
            <th>Source</th>
            <th>Amount (INR)</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {incomeSources.map((inc, idx) => (
            <tr key={idx}>
              <td>{inc.source}</td>
              <td>₹{inc.amount.toFixed(2)}</td>
              <td>
                <button onClick={() => deleteIncome(idx)}>Delete</button>
              </td>
            </tr>
          ))}
          {incomeSources.length === 0 && (
            <tr>
              <td colSpan="3">No income sources added yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Income;
