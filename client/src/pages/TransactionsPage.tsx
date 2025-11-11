import { useState, useEffect } from 'react';
import TransactionList from '@/components/TransactionList';
import AddTransactionForm from '@/components/AddTransactionForm';
import { loadTransactions } from '@/utils/localStorage';

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState(loadTransactions());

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
    <div className="max-w-7xl mx-auto px-4 py-8" data-testid="page-transactions">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Transactions</h1>
          <p className="text-muted-foreground mt-1">View and manage all your transactions</p>
        </div>
        <AddTransactionForm onTransactionAdded={refreshTransactions} />
      </div>

      <TransactionList transactions={transactions} onTransactionDeleted={refreshTransactions} />
    </div>
  );
}
