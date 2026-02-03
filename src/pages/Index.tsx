import { useState } from 'react';
import { useTransactions } from '@/hooks/useTransactions';
import { BalanceCard } from '@/components/BalanceCard';
import { TransactionList } from '@/components/TransactionList';
import { TransactionForm } from '@/components/TransactionForm';
import { ExpenseChart } from '@/components/ExpenseChart';
import { MonthSelector } from '@/components/MonthSelector';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Plus, BarChart3, List } from 'lucide-react';

const Index = () => {
  const {
    groupedTransactions,
    totals,
    overallBalance,
    categoryBreakdown,
    selectedMonth,
    setSelectedMonth,
    addTransaction,
    deleteTransaction,
  } = useTransactions();

  const [sheetOpen, setSheetOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'transactions' | 'chart'>('transactions');

  const handleAddTransaction = (data: Parameters<typeof addTransaction>[0]) => {
    addTransaction(data);
    setSheetOpen(false);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border/50">
        <div className="container max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-foreground">ExpenseFlow</h1>
              <p className="text-sm text-muted-foreground">Track your finances</p>
            </div>
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button size="icon" className="h-10 w-10 gradient-primary text-white rounded-xl shadow-md hover:opacity-90 transition-opacity">
                  <Plus className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl">
                <SheetHeader className="text-left">
                  <SheetTitle>New Transaction</SheetTitle>
                </SheetHeader>
                <div className="mt-6 overflow-y-auto">
                  <TransactionForm onSubmit={handleAddTransaction} />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="container max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Month Selector */}
        <MonthSelector 
          selectedMonth={selectedMonth} 
          onMonthChange={setSelectedMonth} 
        />

        {/* Balance Cards */}
        <div className="space-y-3">
          <BalanceCard
            title="Total Balance"
            amount={overallBalance}
            type="balance"
          />
          <div className="grid grid-cols-2 gap-3">
            <BalanceCard
              title="Income"
              amount={totals.income}
              type="income"
            />
            <BalanceCard
              title="Expenses"
              amount={totals.expense}
              type="expense"
            />
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 p-1 bg-muted rounded-xl">
          <button
            onClick={() => setActiveTab('transactions')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg font-medium transition-all ${
              activeTab === 'transactions'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <List className="h-4 w-4" />
            Transactions
          </button>
          <button
            onClick={() => setActiveTab('chart')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg font-medium transition-all ${
              activeTab === 'chart'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <BarChart3 className="h-4 w-4" />
            Breakdown
          </button>
        </div>

        {/* Content */}
        {activeTab === 'transactions' ? (
          <TransactionList 
            groupedTransactions={groupedTransactions} 
            onDelete={deleteTransaction} 
          />
        ) : (
          <div className="bg-card rounded-2xl p-4 shadow-card animate-fade-in">
            <h3 className="text-lg font-semibold mb-4">Expense Breakdown</h3>
            <ExpenseChart data={categoryBreakdown} />
          </div>
        )}
      </main>

      {/* Floating Action Button for larger screens */}
      <div className="fixed bottom-6 right-6 hidden sm:block">
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <Button 
              size="lg" 
              className="h-14 w-14 rounded-2xl gradient-primary text-white shadow-lg hover:opacity-90 transition-all hover:scale-105"
            >
              <Plus className="h-6 w-6" />
            </Button>
          </SheetTrigger>
        </Sheet>
      </div>
    </div>
  );
};

export default Index;
