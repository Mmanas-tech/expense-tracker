export type TransactionType = 'income' | 'expense';

export type Category = 
  | 'salary'
  | 'freelance'
  | 'investments'
  | 'other-income'
  | 'food'
  | 'transport'
  | 'shopping'
  | 'entertainment'
  | 'bills'
  | 'rent'
  | 'health'
  | 'travel'
  | 'education'
  | 'other';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: Category;
  description: string;
  date: string; // ISO date string
  createdAt: string;
}

export interface CategoryConfig {
  id: Category;
  label: string;
  icon: string;
  type: TransactionType;
  color: string;
}

export const CATEGORIES: CategoryConfig[] = [
  // Income categories
  { id: 'salary', label: 'Salary', icon: 'Briefcase', type: 'income', color: 'hsl(152 69% 45%)' },
  { id: 'freelance', label: 'Freelance', icon: 'Laptop', type: 'income', color: 'hsl(172 66% 45%)' },
  { id: 'investments', label: 'Investments', icon: 'TrendingUp', type: 'income', color: 'hsl(142 60% 50%)' },
  { id: 'other-income', label: 'Other Income', icon: 'Plus', type: 'income', color: 'hsl(168 76% 36%)' },
  
  // Expense categories
  { id: 'food', label: 'Food & Dining', icon: 'Utensils', type: 'expense', color: 'hsl(25 95% 55%)' },
  { id: 'transport', label: 'Transport', icon: 'Car', type: 'expense', color: 'hsl(220 70% 55%)' },
  { id: 'shopping', label: 'Shopping', icon: 'ShoppingBag', type: 'expense', color: 'hsl(280 65% 55%)' },
  { id: 'entertainment', label: 'Entertainment', icon: 'Gamepad2', type: 'expense', color: 'hsl(340 70% 55%)' },
  { id: 'bills', label: 'Bills & Utilities', icon: 'Receipt', type: 'expense', color: 'hsl(45 80% 50%)' },
  { id: 'rent', label: 'Rent', icon: 'Home', type: 'expense', color: 'hsl(200 70% 50%)' },
  { id: 'health', label: 'Healthcare', icon: 'Heart', type: 'expense', color: 'hsl(0 70% 55%)' },
  { id: 'travel', label: 'Travel', icon: 'Plane', type: 'expense', color: 'hsl(190 75% 45%)' },
  { id: 'education', label: 'Education', icon: 'GraduationCap', type: 'expense', color: 'hsl(260 60% 55%)' },
  { id: 'other', label: 'Other', icon: 'MoreHorizontal', type: 'expense', color: 'hsl(210 15% 50%)' },
];

export const getCategoryConfig = (categoryId: Category): CategoryConfig | undefined => {
  return CATEGORIES.find(cat => cat.id === categoryId);
};

export const getIncomeCategories = () => CATEGORIES.filter(cat => cat.type === 'income');
export const getExpenseCategories = () => CATEGORIES.filter(cat => cat.type === 'expense');
