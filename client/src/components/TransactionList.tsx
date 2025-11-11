import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2 } from 'lucide-react';
import { Transaction, deleteTransaction } from '@/utils/localStorage';
import { CATEGORIES } from '@/utils/mockData';
import { useToast } from '@/hooks/use-toast';

interface TransactionListProps {
  transactions: Transaction[];
  onTransactionDeleted?: () => void;
}

export default function TransactionList({ transactions, onTransactionDeleted }: TransactionListProps) {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const { toast } = useToast();

  const filteredTransactions = filterCategory === 'all'
    ? transactions
    : transactions.filter(t => t.category === filterCategory);

  const sortedTransactions = [...filteredTransactions].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const handleDelete = (id: string) => {
    deleteTransaction(id);
    console.log('Transaction deleted:', id);
    toast({
      title: 'Transaction deleted',
      description: 'The transaction has been removed',
    });
    onTransactionDeleted?.();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <Card data-testid="card-transaction-list">
      <CardHeader>
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <CardTitle>Transaction History</CardTitle>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-48" data-testid="select-filter-category">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {CATEGORIES.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {sortedTransactions.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground" data-testid="text-no-transactions">
            No transactions found. Add your first transaction to get started.
          </div>
        ) : (
          <div className="space-y-3">
            {sortedTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 rounded-md bg-muted/50 hover-elevate"
                data-testid={`transaction-${transaction.id}`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium truncate" data-testid={`text-description-${transaction.id}`}>
                      {transaction.description}
                    </p>
                    <Badge variant="outline" data-testid={`badge-category-${transaction.id}`}>
                      {transaction.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground" data-testid={`text-date-${transaction.id}`}>
                    {formatDate(transaction.date)}
                  </p>
                </div>
                
                <div className="flex items-center gap-3">
                  <p
                    className={`text-lg font-bold ${
                      transaction.type === 'income' ? 'text-primary' : 'text-destructive'
                    }`}
                    data-testid={`text-amount-${transaction.id}`}
                  >
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </p>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(transaction.id)}
                    data-testid={`button-delete-${transaction.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
