function ExpenseList({ expenses, onDelete }) {
  return (
    <div className="expense-list">
      <h2>Expense History</h2>
      {!expenses.length ? (
        <p>No expenses found.</p>
      ) : (
        <ul>
          {expenses.map((exp, i) => (
            <li key={i} className="expense-item">
              <div className="expense-info">
                <span className="expense-name">{exp.desc}</span>
                <span className="expense-amount">₹{exp.amount.toFixed(2)}</span>
                <span className="expense-category">{exp.category}</span>
                <span className="expense-date">{exp.date}</span>
                <span className="expense-paidBy">Paid by: {exp.paidBy}</span>
                <span className="expense-participants">{exp.participants?.join(", ") || ""}</span>
              </div>
              <button className="btn-delete" onClick={() => onDelete(exp._id)}>✕</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ExpenseList;
