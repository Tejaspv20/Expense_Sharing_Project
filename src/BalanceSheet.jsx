function BalanceSheet({ balances }) {
  return (
    <div className="balance-sheet">
      <h2>Balances</h2>
      {!balances.length ? (
        <p>No balances to show.</p>
      ) : (
        <ul>
          {balances.map(({ person, balance }) => (
            <li key={person} className="balance-item">
              {person}: {balance > 0 ? `is owed ₹${balance.toFixed(2)}` : `owes ₹${Math.abs(balance).toFixed(2)}`}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default BalanceSheet;
