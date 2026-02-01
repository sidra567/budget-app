import { useMemo } from 'react';
import './MonthlySummary.css';

export const MonthlySummary = ({ transactions }) => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyData = useMemo(() => {
    const monthlyTransactions = transactions.filter(t => {
      const transactionDate = new Date(t.date);
      return (
        transactionDate.getMonth() === currentMonth &&
        transactionDate.getFullYear() === currentYear
      );
    });

    const income = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const expenses = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const savingsPercentage = income > 0 ? ((income - expenses) / income) * 100 : 0;

    const categoryTotals = monthlyTransactions
      .filter(t => t.type === 'expense' && t.category)
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + parseFloat(t.amount);
        return acc;
      }, {});

    const maxExpense = Math.max(...Object.values(categoryTotals), 1);

    return {
      income,
      expenses,
      savingsPercentage,
      categoryTotals,
      maxExpense,
    };
  }, [transactions, currentMonth, currentYear]);

  const getMonthName = () => {
    return new Date(currentYear, currentMonth).toLocaleString('en-US', { month: 'long' });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 75) return '#4CAF50';
    if (percentage >= 50) return '#FF9800';
    return '#FF5722';
  };

  return (
    <div className="monthly-summary-container">
      <h2 className="summary-title">Monthly Summary</h2>
      <p className="summary-month">{getMonthName()} {currentYear}</p>

      <div className="savings-section">
        <h3 className="section-label">Savings Rate</h3>
        <div className="savings-circle">
          <svg viewBox="0 0 120 120" className="circle-svg">
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="#E0E0E0"
              strokeWidth="10"
            />
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke={getProgressColor(monthlyData.savingsPercentage)}
              strokeWidth="10"
              strokeDasharray={`${(monthlyData.savingsPercentage / 100) * 314} 314`}
              strokeDashoffset="0"
              transform="rotate(-90 60 60)"
              className="progress-circle"
            />
          </svg>
          <div className="savings-text">
            <span className="savings-percentage">
              {Math.max(0, Math.round(monthlyData.savingsPercentage))}%
            </span>
          </div>
        </div>
      </div>

      {Object.keys(monthlyData.categoryTotals).length > 0 && (
        <div className="category-section">
          <h3 className="section-label">Expense Breakdown</h3>
          <div className="category-bars">
            {Object.entries(monthlyData.categoryTotals)
              .sort((a, b) => b[1] - a[1])
              .map(([category, amount]) => (
                <div key={category} className="category-bar-item">
                  <div className="category-info">
                    <span className="category-name">
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </span>
                    <span className="category-amount">
                      {formatCurrency(amount)}
                    </span>
                  </div>
                  <div className="bar-container">
                    <div
                      className="bar-fill"
                      style={{
                        width: `${(amount / monthlyData.maxExpense) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {Object.keys(monthlyData.categoryTotals).length === 0 && (
        <div className="no-data">
          <p>No expenses recorded this month</p>
        </div>
      )}
    </div>
  );
};