import { 
  Briefcase, Laptop, TrendingUp, Plus, Utensils, Car, 
  ShoppingBag, Gamepad2, Receipt, Home, Heart, Plane, 
  GraduationCap, MoreHorizontal, LucideIcon
} from 'lucide-react';
import { Category, getCategoryConfig } from '@/types/transaction';
import { cn } from '@/lib/utils';

const iconMap: Record<string, LucideIcon> = {
  Briefcase,
  Laptop,
  TrendingUp,
  Plus,
  Utensils,
  Car,
  ShoppingBag,
  Gamepad2,
  Receipt,
  Home,
  Heart,
  Plane,
  GraduationCap,
  MoreHorizontal,
};

interface CategoryIconProps {
  category: Category;
  size?: 'sm' | 'md' | 'lg';
  showBackground?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
};

const iconSizes = {
  sm: 14,
  md: 18,
  lg: 22,
};

export function CategoryIcon({ 
  category, 
  size = 'md', 
  showBackground = true,
  className 
}: CategoryIconProps) {
  const config = getCategoryConfig(category);
  
  if (!config) return null;

  const IconComponent = iconMap[config.icon];
  
  if (!IconComponent) return null;

  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-xl transition-transform hover:scale-105',
        sizeClasses[size],
        showBackground && 'shadow-sm',
        className
      )}
      style={{
        backgroundColor: showBackground ? `${config.color}20` : 'transparent',
        color: config.color,
      }}
    >
      <IconComponent size={iconSizes[size]} />
    </div>
  );
}
