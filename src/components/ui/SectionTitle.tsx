import * as React from 'react';
import { cn } from '@/lib/utils';

interface SectionTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
}

export function SectionTitle({ title, subtitle, className, ...props }: SectionTitleProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center text-center mb-16 space-y-4', className)} {...props}>
      {subtitle && (
        <span className="text-primary font-medium tracking-wider uppercase text-sm">
          {subtitle}
        </span>
      )}
      <h2 className="text-4xl md:text-5xl font-bold text-foreground">
        {title}
      </h2>
      <div className="h-1 w-20 bg-primary mx-auto rounded-full mt-6" />
    </div>
  );
}
