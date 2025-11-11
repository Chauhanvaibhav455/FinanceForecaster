import SpendingChart from '../SpendingChart';
import { Transaction } from '@/utils/localStorage';

export default function SpendingChartExample() {
  const mockTransactions: Transaction[] = [
    { id: '1', description: 'Salary', amount: 3500, category: 'Salary', date: '2025-09-15', type: 'income' },
    { id: '2', description: 'Groceries', amount: 250, category: 'Food', date: '2025-09-18', type: 'expense' },
    { id: '3', description: 'Freelance', amount: 800, category: 'Freelance', date: '2025-10-05', type: 'income' },
    { id: '4', description: 'Rent', amount: 1200, category: 'Utilities', date: '2025-10-01', type: 'expense' },
    { id: '5', description: 'Salary', amount: 3500, category: 'Salary', date: '2025-10-15', type: 'income' },
    { id: '6', description: 'Dinner', amount: 85, category: 'Food', date: '2025-10-20', type: 'expense' },
    { id: '7', description: 'Salary', amount: 3500, category: 'Salary', date: '2025-11-15', type: 'income' },
    { id: '8', description: 'Gas', amount: 60, category: 'Transportation', date: '2025-11-08', type: 'expense' },
  ];

  return (
    <div className="p-8 bg-background">
      <div className="max-w-4xl">
        <SpendingChart transactions={mockTransactions} />
      </div>
    </div>
  );
}
