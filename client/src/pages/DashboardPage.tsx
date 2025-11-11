import { useState, useEffect } from 'react';
import MetricCard from '@/components/MetricCard';
import SpendingChart from '@/components/SpendingChart';
import PredictionCard from '@/components/PredictionCard';
import AddTransactionForm from '@/components/AddTransactionForm';
import { loadTransactions, calculateTotals } from '@/utils/localStorage';

export default function DashboardPage() {
  const [transactions, setTransactions] = useState(loadTransactions());
  const { income, expenses, balance } = calculateTotals(transactions);

  const refreshTransactions = () => {
    setTransactions(loadTransactions());
  };

  useEffect(() => {
    const handleStorageChange = () => {
      refreshTransactions();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" data-testid="page-dashboard">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Track your financial overview</p>
        </div>
        <AddTransactionForm onTransactionAdded={refreshTransactions} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <MetricCard title="Total Income" value={income} type="income" />
        <MetricCard title="Total Expenses" value={expenses} type="expense" />
        <MetricCard title="Current Balance" value={balance} type="balance" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SpendingChart transactions={transactions} />
        </div>
        <div>
          <PredictionCard />
        </div>
      </div>
    </div>
  );
}
