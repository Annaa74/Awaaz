import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-[3px] whitespace-nowrap text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-[var(--blue-dark)] text-white hover:bg-[#254b57]',
        outline: 'border border-[#d7dedb] text-[var(--blue-dark)] hover:bg-[var(--blue-soft)]',
        ghost: 'text-[var(--blue-dark)] hover:bg-[var(--blue-soft)]',
      },
      size: {
        default: 'min-h-12 px-5',
        sm: 'min-h-10 px-4 text-xs',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

/** A project-themed shadcn/ui Button primitive, built from accessible native button semantics. */
export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Component = asChild ? Slot : 'button';
  return <Component data-slot="button" className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
