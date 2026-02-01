import './SummaryCards.css';

export const SummaryCards = ({ totals }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="summary-cards">
      <div className="summary-card balance-card">
        <h3 className="card-label">Total Balance</h3>
        <p className="card-amount balance-amount">{formatCurrency(totals.balance)}</p>
      </div>

      <div className="summary-card income-card">
        <h3 className="card-label">Income</h3>
        <p className="card-amount income-amount">{formatCurrency(totals.income)}</p>
      </div>

      <div className="summary-card expense-card">
        <h3 className="card-label">Expenses</h3>
        <p className="card-amount expense-amount">{formatCurrency(totals.expenses)}</p>
      </div>
    </div>
  );
};
