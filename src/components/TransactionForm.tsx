import { useState } from 'react';
import { TransactionType, Category, getIncomeCategories, getExpenseCategories } from '@/types/transaction';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { CalendarIcon, Plus, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { CategoryIcon } from './CategoryIcon';

interface TransactionFormProps {
  onSubmit: (data: {
    type: TransactionType;
    amount: number;
    category: Category;
    description: string;
    date: string;
  }) => void;
}

export function TransactionForm({ onSubmit }: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category | null>(null);
  const [description, setDescription] = useState('');
  const [date, setDate] = useState<Date>(new Date());
  const [calendarOpen, setCalendarOpen] = useState(false);

  const categories = type === 'income' ? getIncomeCategories() : getExpenseCategories();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || !category) return;

    onSubmit({
      type,
      amount: parseFloat(amount),
      category,
      description,
      date: date.toISOString(),
    });

    // Reset form
    setAmount('');
    setCategory(null);
    setDescription('');
    setDate(new Date());
  };

  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    setCategory(null);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Type Toggle */}
      <div className="flex gap-2 p-1 bg-muted rounded-xl">
        <button
          type="button"
          onClick={() => handleTypeChange('expense')}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg font-medium transition-all',
            type === 'expense' 
              ? 'bg-expense text-expense-foreground shadow-sm' 
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <ArrowUpRight className="h-4 w-4" />
          Expense
        </button>
        <button
          type="button"
          onClick={() => handleTypeChange('income')}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg font-medium transition-all',
            type === 'income' 
              ? 'bg-income text-income-foreground shadow-sm' 
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <ArrowDownLeft className="h-4 w-4" />
          Income
        </button>
      </div>

      {/* Amount */}
      <div className="space-y-2">
        <Label htmlFor="amount">Amount</Label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
            $
          </span>
          <Input
            id="amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="pl-8 text-lg font-semibold h-12"
            required
          />
        </div>
      </div>

      {/* Category */}
      <div className="space-y-2">
        <Label>Category</Label>
        <div className="grid grid-cols-4 gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={cn(
                'flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all',
                category === cat.id
                  ? 'border-primary bg-accent shadow-sm'
                  : 'border-transparent bg-muted/50 hover:bg-muted'
              )}
            >
              <CategoryIcon category={cat.id} size="sm" />
              <span className="text-xs font-medium text-center leading-tight">
                {cat.label.split(' ')[0]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">Description (optional)</Label>
        <Input
          id="description"
          placeholder="Add a note..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="h-11"
        />
      </div>

      {/* Date */}
      <div className="space-y-2">
        <Label>Date</Label>
        <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              className="w-full h-11 justify-start text-left font-normal"
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {format(date, 'PPP')}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={(d) => {
                if (d) setDate(d);
                setCalendarOpen(false);
              }}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Submit */}
      <Button 
        type="submit" 
        className={cn(
          'w-full h-12 text-base font-semibold',
          type === 'income' ? 'gradient-income' : 'gradient-expense',
          'text-white hover:opacity-90 transition-opacity'
        )}
        disabled={!amount || !category}
      >
        <Plus className="mr-2 h-5 w-5" />
        Add {type === 'income' ? 'Income' : 'Expense'}
      </Button>
    </form>
  );
}
