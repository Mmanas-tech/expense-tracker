import { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { Transaction, getCategoryConfig } from '@/types/transaction';
import { CategoryIcon } from './CategoryIcon';
import { cn } from '@/lib/utils';
import { Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';

interface TransactionItemProps {
  transaction: Transaction;
  onDelete: (id: string) => void;
}

export function TransactionItem({ transaction, onDelete }: TransactionItemProps) {
  const category = getCategoryConfig(transaction.category);
  const isIncome = transaction.type === 'income';

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="group flex items-center gap-4 rounded-xl bg-card p-4 shadow-card transition-all duration-200 hover:shadow-card-hover animate-fade-in">
      <CategoryIcon category={transaction.category} size="md" />
      
      <div className="flex-1 min-w-0">
        <p className="font-medium text-foreground truncate">
          {transaction.description || category?.label}
        </p>
        <p className="text-sm text-muted-foreground">
          {category?.label}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <p className={cn(
          'font-semibold tabular-nums',
          isIncome ? 'text-income' : 'text-expense'
        )}>
          {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
        </p>
        
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Transaction</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete this transaction? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => onDelete(transaction.id)}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}

interface TransactionListProps {
  groupedTransactions: {
    date: string;
    transactions: Transaction[];
    total: number;
  }[];
  onDelete: (id: string) => void;
}

export function TransactionList({ groupedTransactions, onDelete }: TransactionListProps) {
  const formatCurrency = (value: number) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(Math.abs(value));
    return value >= 0 ? `+${formatted}` : `-${formatted}`;
  };

  if (groupedTransactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-4 rounded-full bg-muted p-4">
          <Wallet className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground">No transactions yet</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Add your first income or expense to get started
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {groupedTransactions.map(group => (
        <div key={group.date} className="animate-slide-up">
          <div className="mb-3 flex items-center justify-between px-1">
            <p className="text-sm font-medium text-muted-foreground">
              {format(parseISO(group.date), 'EEEE, MMMM d')}
            </p>
            <p className={cn(
              'text-sm font-medium',
              group.total >= 0 ? 'text-income' : 'text-expense'
            )}>
              {formatCurrency(group.total)}
            </p>
          </div>
          <div className="space-y-2">
            {group.transactions.map(transaction => (
              <TransactionItem
                key={transaction.id}
                transaction={transaction}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

import { Wallet } from 'lucide-react';
