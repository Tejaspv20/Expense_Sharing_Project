import { useState } from "react";

const API_BASE_URL = "http://localhost:8081";

function ExpenseForm({ groupId, onAdd }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [participants, setParticipants] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !amount || !category || !date || !paidBy || !participants) {
      alert("Please fill all fields.");
      return;
    }
    const expense = {
      desc: name,
      amount: parseFloat(amount),
      category,
      date,
      paidBy,
      group: groupId,
      participants: participants.split(",").map((p) => p.trim()),
    };
    fetch(`${API_BASE_URL}/expenses/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(expense),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to add expense");
        return res.json();
      })
      .then(() => {
        onAdd();
        setName("");
        setAmount("");
        setCategory("");
        setDate("");
        setPaidBy("");
        setParticipants("");
      })
      .catch((err) => alert(err.message));
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2 style={{ gridColumn: "1 / -1" }}>Add Expense</h2>
      <input type="text" placeholder="Expense Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <input type="text" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <input type="text" placeholder="Paid by (Person Name)" value={paidBy} onChange={(e) => setPaidBy(e.target.value)} />
      <input type="text" placeholder="Participants (comma separated)" value={participants} onChange={(e) => setParticipants(e.target.value)} />
      <button type="submit" className="btn-add">Add Expense</button>
    </form>
  );
}

export default ExpenseForm;
