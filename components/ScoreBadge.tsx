import { cn } from '@/lib/utils';

interface ScoreBadgeProps {
  score: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ScoreBadge({ score, label = 'Critic Score', size = 'md', className }: ScoreBadgeProps) {
  const sizes = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-2xl'
  };

  return (
    <div className={cn('inline-flex items-center gap-2 bg-terracotta text-cream rounded-full', sizes[size], className)}>
      <span className="font-semibold">{score.toFixed(1)}</span>
      {label && size !== 'sm' && <span className="text-xs opacity-90">{label}</span>}
    </div>
  );
}
