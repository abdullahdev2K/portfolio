'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface TileProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'section' | 'article' | 'a';
  href?: string;
  /** Dark tile with the amber glow that follows the cursor. */
  glow?: boolean;
}

function handleMove(e: React.PointerEvent<HTMLElement>) {
  // Touch has no "leave", so a tapped tile would stay tilted.
  if (e.pointerType !== 'mouse') return;

  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;
  el.style.setProperty('--mx', `${x * 100}%`);
  el.style.setProperty('--my', `${y * 100}%`);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // Wide tiles tilt less, so their edges travel about as far as small ones.
  const angle = Math.max(4, Math.min(11, 3400 / rect.width));
  el.style.transform = `perspective(1100px) rotateX(${(0.5 - y) * angle}deg) rotateY(${(x - 0.5) * angle}deg) scale(1.012)`;
}

function handleLeave(e: React.PointerEvent<HTMLElement>) {
  const { style } = e.currentTarget;
  style.transform = '';
  style.removeProperty('--mx');
  style.removeProperty('--my');
}

export function Tile({ as: Tag = 'div', glow, className, ...props }: TileProps) {
  return (
    <Tag
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn('tile rounded-[22px]', glow && 'tile-glow', className)}
      {...props}
    />
  );
}
