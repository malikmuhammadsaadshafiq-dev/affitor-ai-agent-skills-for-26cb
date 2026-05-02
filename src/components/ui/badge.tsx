import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-zinc-900 text-white border-zinc-900',
        secondary: 'bg-zinc-100 text-zinc-700 border-zinc-200',
        outline: 'text-zinc-700 border-zinc-200 bg-white',
        success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        research: 'bg-blue-50 text-blue-700 border-blue-200',
        optimization: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        tracking: 'bg-violet-50 text-violet-700 border-violet-200',
        content: 'bg-amber-50 text-amber-700 border-amber-200',
        compliance: 'bg-rose-50 text-rose-700 border-rose-200',
      },
    },
    defaultVariants: { variant: 'secondary' },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
