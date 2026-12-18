import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cn } from "@/app/lib/utils";

interface MarqueeProps extends ComponentPropsWithoutRef<'div'> {
  reverse?: boolean;
  pauseOnHover?: boolean;
  children?: ReactNode;
  vertical?: boolean;
  repeat?: number;
}

export function Marquee({
  className,
  reverse,
  pauseOnHover = false,
  children,
  vertical = false,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn(
        'group flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)]',
        vertical ? 'flex-col' : 'flex-row',
        className,
      )}
    >
      <div
        className={cn(
          'flex w-max shrink-0 [gap:var(--gap)]',
          !vertical && 'animate-marquee flex-row',
          vertical && 'animate-marquee-vertical flex-col',
          pauseOnHover && 'group-hover:[animation-play-state:paused]',
          reverse && '[animation-direction:reverse]',
        )}
      >
        {children}
        {children}
      </div>
    </div>
  );
}