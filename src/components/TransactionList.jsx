import './TransactionList.css';

export const TransactionList = ({ transactions, onEdit, onDelete }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (transactions.length === 0) {
    return (
      <div className="transaction-list-container">
        <h2 className="list-title">Transactions</h2>
        <div className="empty-state">
          <p>No transactions yet. Add your first transaction above!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="transaction-list-container">
      <h2 className="list-title">Transactions</h2>
      <div className="transaction-list">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className={`transaction-item ${transaction.type}`}
          >
            <div className="transaction-info">
              <div className="transaction-main">
                <h3 className="transaction-description">{transaction.description}</h3>
                {transaction.category && (
                  <span className="transaction-category">
                    {transaction.category.charAt(0).toUpperCase() + transaction.category.slice(1)}
                  </span>
                )}
              </div>
              <p className="transaction-date">{formatDate(transaction.date)}</p>
            </div>

            <div className="transaction-right">
              <p className={`transaction-amount ${transaction.type}-text`}>
                {transaction.type === 'income' ? '+' : '-'}{formatCurrency(parseFloat(transaction.amount))}
              </p>
              <div className="transaction-actions">
                <button
                  onClick={() => onEdit(transaction)}
                  className="action-button edit-button"
                  title="Edit"
                >
                  ✏️
                </button>
                <button
                  onClick={() => onDelete(transaction.id)}
                  className="action-button delete-button"
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};