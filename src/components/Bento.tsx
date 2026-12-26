import * as React from 'react';
import { cn } from '@/lib/utils';

export function Bento({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-3 lg:auto-rows-[minmax(220px,auto)] lg:grid-cols-4 lg:gap-[18px]',
        className,
      )}
      {...props}
    />
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-8 text-[clamp(40px,5vw,68px)] leading-[0.98] font-extrabold tracking-[-0.045em]">
      {children}
    </h2>
  );
}
