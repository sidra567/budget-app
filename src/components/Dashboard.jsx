import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../supabaseClient';
import { SummaryCards } from './SummaryCards';
import { TransactionForm } from './TransactionForm';
import { TransactionList } from './TransactionList';
import { MonthlySummary } from './MonthlySummary';
import './Dashboard.css';

export const Dashboard = () => {
  const { user, signOut } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTransaction, setEditingTransaction] = useState(null);

  useEffect(() => {
    fetchTransactions();
  }, [user]);

  const fetchTransactions = async () => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false });

      if (error) throw error;
      setTransactions(data || []);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setLoading(false);
    }
  };


  const handleAddTransaction = async (transaction) => {
    console.log('Attempting to add transaction:', transaction);
    console.log('Current User ID:', user?.id);

    try {
      const payload = { ...transaction, user_id: user?.id };

      if (!user?.id) {
        throw new Error("User is not logged in! User ID is missing.");
      }

      const { data, error } = await supabase
        .from('transactions')
        .insert([payload])
        .select()
        .single();

      if (error) throw error;
      setTransactions([data, ...transactions]);
    } catch (error) {
      console.error('Error adding transaction:', error);
      alert(`Failed to add transaction: ${error.message || error.details || 'Unknown error'}`);
    }
  };

  const handleUpdateTransaction = async (transaction) => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .update(transaction)
        .eq('id', transaction.id)
        .select()
        .single();

      if (error) throw error;
      setTransactions(transactions.map(t => t.id === data.id ? data : t));
      setEditingTransaction(null);
    } catch (error) {
      console.error('Error updating transaction:', error);
      alert('Failed to update transaction');
    }
  };

  const handleDeleteTransaction = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('transactions')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setTransactions(transactions.filter(t => t.id !== id));
    } catch (error) {
      console.error('Error deleting transaction:', error);
      alert('Failed to delete transaction');
    }
  };

  const handleLogout = async () => {
    await signOut();
  };

  const calculateTotals = () => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const balance = income - expenses;

    return { income, expenses, balance };
  };

  const totals = calculateTotals();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1 className="dashboard-title">Budget Planner</h1>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </header>

      <div className="dashboard-content">
        <SummaryCards totals={totals} />

        <div className="dashboard-grid">
          <div className="form-section">
            <TransactionForm
              onSubmit={editingTransaction ? handleUpdateTransaction : handleAddTransaction}
              editingTransaction={editingTransaction}
              onCancel={() => setEditingTransaction(null)}
            />
          </div>

          <div className="summary-section">
            <MonthlySummary transactions={transactions} />
          </div>
        </div>

        <TransactionList
          transactions={transactions}
          onEdit={setEditingTransaction}
          onDelete={handleDeleteTransaction}
        />
      </div>
    </div>
  );
};
