import { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface SectionHeadingProps {
  badge?: string;
  title: ReactNode;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({ badge, title, subtitle, centered = true, className }: SectionHeadingProps) {
  return (
    <div className={cn('mb-16', centered && 'text-center', className)}>
      {badge && (
        <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-primary-100 text-primary-700 mb-4">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className={cn(
          'text-lg md:text-xl text-neutral-600 leading-relaxed max-w-3xl',
          centered && 'mx-auto'
        )}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
