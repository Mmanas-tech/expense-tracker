import { useState, useEffect, useCallback, useMemo } from 'react';
import { Transaction, TransactionType, Category } from '@/types/transaction';
import { format, parseISO, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

const STORAGE_KEY = 'expense-tracker-transactions';

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [selectedMonth, setSelectedMonth] = useState<Date>(new Date());

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = useCallback((
    data: Omit<Transaction, 'id' | 'createdAt'>
  ) => {
    const newTransaction: Transaction = {
      ...data,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
    return newTransaction;
  }, []);

  const updateTransaction = useCallback((id: string, data: Partial<Transaction>) => {
    setTransactions(prev =>
      prev.map(t => (t.id === id ? { ...t, ...data } : t))
    );
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  // Filter transactions for selected month
  const monthlyTransactions = useMemo(() => {
    const start = startOfMonth(selectedMonth);
    const end = endOfMonth(selectedMonth);
    
    return transactions
      .filter(t => {
        const date = parseISO(t.date);
        return isWithinInterval(date, { start, end });
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, selectedMonth]);

  // Calculate totals
  const totals = useMemo(() => {
    const income = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const expense = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    return {
      income,
      expense,
      balance: income - expense,
    };
  }, [monthlyTransactions]);

  // Category breakdown for chart
  const categoryBreakdown = useMemo(() => {
    const expensesByCategory = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {} as Record<Category, number>);

    return Object.entries(expensesByCategory)
      .map(([category, amount]) => ({
        category: category as Category,
        amount,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [monthlyTransactions]);

  // Group transactions by date
  const groupedTransactions = useMemo(() => {
    const groups: Record<string, Transaction[]> = {};
    
    monthlyTransactions.forEach(t => {
      const dateKey = format(parseISO(t.date), 'yyyy-MM-dd');
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(t);
    });

    return Object.entries(groups)
      .map(([date, items]) => ({
        date,
        transactions: items,
        total: items.reduce((sum, t) => 
          sum + (t.type === 'income' ? t.amount : -t.amount), 0
        ),
      }))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [monthlyTransactions]);

  // Overall balance (all time)
  const overallBalance = useMemo(() => {
    return transactions.reduce((sum, t) => 
      sum + (t.type === 'income' ? t.amount : -t.amount), 0
    );
  }, [transactions]);

  return {
    transactions: monthlyTransactions,
    groupedTransactions,
    totals,
    overallBalance,
    categoryBreakdown,
    selectedMonth,
    setSelectedMonth,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  };
}
