import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import type { SortDirection } from '@/types';

interface SortIconProps {
  active: boolean;
  direction: SortDirection;
}

export function SortIcon({ active, direction }: SortIconProps) {
  if (!active) return <ArrowUpDown className="ml-1 inline h-3 w-3 opacity-40" />;

  return direction === 'asc' ? (
    <ArrowUp className="ml-1 inline h-3 w-3" />
  ) : (
    <ArrowDown className="ml-1 inline h-3 w-3" />
  );
}
