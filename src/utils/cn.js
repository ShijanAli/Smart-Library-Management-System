import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// cn('p-4', isActive && 'bg-brand', className) -> merges classes and resolves conflicts.
export const cn = (...inputs) => twMerge(clsx(inputs))
