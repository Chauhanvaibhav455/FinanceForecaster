import TransactionList from '../TransactionList';
import { Transaction } from '@/utils/localStorage';

export default function TransactionListExample() {
  const mockTransactions: Transaction[] = [
    { id: '1', description: 'Monthly Salary', amount: 3500, category: 'Salary', date: '2025-11-01', type: 'income' },
    { id: '2', description: 'Grocery Shopping', amount: 85.50, category: 'Food', date: '2025-11-05', type: 'expense' },
    { id: '3', description: 'Freelance Project', amount: 500, category: 'Freelance', date: '2025-11-07', type: 'income' },
    { id: '4', description: 'Electric Bill', amount: 120, category: 'Utilities', date: '2025-11-08', type: 'expense' },
    { id: '5', description: 'Movie Tickets', amount: 30, category: 'Entertainment', date: '2025-11-09', type: 'expense' },
  ];

  return (
    <div className="p-8 bg-background">
      <div className="max-w-4xl">
        <TransactionList transactions={mockTransactions} onTransactionDeleted={() => console.log('Deleted')} />
      </div>
    </div>
  );
}
