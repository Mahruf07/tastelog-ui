import { cn } from '@/lib/utils';

interface ChipProps {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Chip({ children, active = false, onClick, className }: ChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'px-4 py-1.5 rounded-full text-sm transition-all duration-200 border whitespace-nowrap',
        active 
          ? 'bg-terracotta-tint border-terracotta text-espresso' 
          : 'bg-butter-cream border-warm-sand text-cocoa hover:border-terracotta/40',
        className
      )}
    >
      {children}
    </button>
  );
}
