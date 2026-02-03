import { format, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MonthSelectorProps {
  selectedMonth: Date;
  onMonthChange: (date: Date) => void;
}

export function MonthSelector({ selectedMonth, onMonthChange }: MonthSelectorProps) {
  const goToPreviousMonth = () => {
    onMonthChange(subMonths(selectedMonth, 1));
  };

  const goToNextMonth = () => {
    onMonthChange(addMonths(selectedMonth, 1));
  };

  const goToCurrentMonth = () => {
    onMonthChange(new Date());
  };

  const isCurrentMonth = 
    format(selectedMonth, 'yyyy-MM') === format(new Date(), 'yyyy-MM');

  return (
    <div className="flex items-center justify-between">
      <Button
        variant="ghost"
        size="icon"
        onClick={goToPreviousMonth}
        className="h-9 w-9"
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>

      <button
        onClick={goToCurrentMonth}
        className="flex flex-col items-center px-4 py-1 rounded-lg hover:bg-muted transition-colors"
      >
        <span className="text-lg font-semibold text-foreground">
          {format(selectedMonth, 'MMMM yyyy')}
        </span>
        {!isCurrentMonth && (
          <span className="text-xs text-primary">Go to current</span>
        )}
      </button>

      <Button
        variant="ghost"
        size="icon"
        onClick={goToNextMonth}
        className="h-9 w-9"
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  );
}
