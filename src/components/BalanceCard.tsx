import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

interface BalanceCardProps {
  title: string;
  amount: number;
  type: 'income' | 'expense' | 'balance';
  className?: string;
}

export function BalanceCard({ title, amount, type, className }: BalanceCardProps) {
  const isPositive = type === 'income' || (type === 'balance' && amount >= 0);
  const isNegative = type === 'expense' || (type === 'balance' && amount < 0);

  const icons = {
    income: TrendingUp,
    expense: TrendingDown,
    balance: Wallet,
  };
  
  const Icon = icons[type];

  const formatCurrency = (value: number) => {
    const absValue = Math.abs(value);
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(absValue);
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl p-5 shadow-card transition-all duration-300 hover:shadow-card-hover',
        type === 'balance' && 'gradient-primary text-white',
        type === 'income' && 'bg-card border border-income/20',
        type === 'expense' && 'bg-card border border-expense/20',
        className
      )}
    >
      {/* Background decoration */}
      {type === 'balance' && (
        <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />
      )}
      
      <div className="relative z-10 flex items-start justify-between">
        <div className="space-y-1">
          <p className={cn(
            'text-sm font-medium',
            type === 'balance' ? 'text-white/80' : 'text-muted-foreground'
          )}>
            {title}
          </p>
          <p className={cn(
            'text-2xl font-bold tracking-tight',
            type === 'balance' && 'text-white',
            type === 'income' && 'text-income',
            type === 'expense' && 'text-expense',
          )}>
            {type === 'balance' && amount < 0 && '-'}
            {formatCurrency(amount)}
          </p>
        </div>
        
        <div className={cn(
          'flex h-10 w-10 items-center justify-center rounded-xl',
          type === 'balance' && 'bg-white/20',
          type === 'income' && 'bg-income-muted',
          type === 'expense' && 'bg-expense-muted',
        )}>
          <Icon className={cn(
            'h-5 w-5',
            type === 'balance' && 'text-white',
            type === 'income' && 'text-income',
            type === 'expense' && 'text-expense',
          )} />
        </div>
      </div>
    </div>
  );
}
