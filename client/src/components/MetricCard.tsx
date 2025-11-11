import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: number;
  type?: 'income' | 'expense' | 'balance';
}

export default function MetricCard({ title, value, type }: MetricCardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getIcon = () => {
    switch (type) {
      case 'income':
        return <TrendingUp className="w-5 h-5 text-primary" />;
      case 'expense':
        return <TrendingDown className="w-5 h-5 text-destructive" />;
      default:
        return <Wallet className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getValueColor = () => {
    switch (type) {
      case 'income':
        return 'text-primary';
      case 'expense':
        return 'text-destructive';
      case 'balance':
        return value >= 0 ? 'text-primary' : 'text-destructive';
      default:
        return 'text-foreground';
    }
  };

  return (
    <Card data-testid={`card-metric-${type || 'default'}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-muted-foreground">{title}</span>
          {getIcon()}
        </div>
        <div className={`text-3xl font-bold ${getValueColor()}`}>
          {formatCurrency(value)}
        </div>
      </CardContent>
    </Card>
  );
}
