'use client'

import * as React from 'react'

import { cn } from '@/lib/utils'

type SelectProps = {
  value?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
  children?: React.ReactNode
  className?: string
}

function Select({ value, onValueChange, disabled, className, children }: SelectProps) {
  return (
    <select
      className={cn(
        'flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground',
        'focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50',
        className,
      )}
      value={value}
      disabled={disabled}
      onChange={(e) => onValueChange?.(e.target.value)}
    >
      {children}
    </select>
  )
}

export { Select }



