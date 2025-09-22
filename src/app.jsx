import { useState, useEffect } from "react";
import RegisterUser from "./RegisterUser";
import CreateGroup from "./CreateGroup";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList"; // Assuming you have these components separated
import BalanceSheet from "./BalanceSheet";

const API_BASE_URL = "http://localhost:8081";

function App() {
  const [user, setUser] = useState(null);
  const [group, setGroup] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [balances, setBalances] = useState([]);

  const fetchExpenses = () => {
    if (!group) return;
    fetch(`${API_BASE_URL}/expenses/group/${group._id}`)
      .then(res => res.json())
      .then(setExpenses)
      .catch(() => alert("Error loading expenses."));
  };

  const fetchBalances = () => {
    if (!group) return;
    fetch(`${API_BASE_URL}/expenses/balances/${group._id}`)
      .then(res => res.json())
      .then(setBalances)
      .catch(() => alert("Error loading balances."));
  };

  const deleteExpense = (id) => {
    fetch(`${API_BASE_URL}/expenses/delete/${id}`, { method: "DELETE" })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to delete.");
        fetchExpenses();
        fetchBalances();
      })
      .catch((err) => alert(err.message));
  };

  useEffect(() => {
    fetchExpenses();
    fetchBalances();
  }, [group]);

  return (
    <div className="container">
      {!user && <RegisterUser onRegister={setUser} />}
      {user && !group && <CreateGroup onGroupCreated={setGroup} />}
      {user && group && (
        <>
          <ExpenseForm groupId={group._id} onAdd={fetchExpenses} />
          <ExpenseList expenses={expenses} onDelete={deleteExpense} />
          <BalanceSheet balances={balances} />
          <div className="total-expense">
            <h3>Total Expenses: ₹{expenses.reduce((acc, e) => acc + e.amount, 0).toFixed(2)}</h3>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
