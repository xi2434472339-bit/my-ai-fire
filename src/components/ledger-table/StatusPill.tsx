import { cn } from '@/lib/utils';
import { desktopStatusPillClass, mobileStatusPillClass } from '@/components/ledger-table/styles';

interface StatusPillProps {
  status: string;
  variant: 'mobile' | 'desktop';
}

export function StatusPill({ status, variant }: StatusPillProps) {
  return (
    <span
      className={cn(
        variant === 'desktop'
          ? 'inline-block rounded-full px-2 py-0.5 text-xs font-medium'
          : 'shrink-0 rounded-full px-2 py-0.5 text-xs font-medium',
        variant === 'desktop' ? desktopStatusPillClass(status) : mobileStatusPillClass(status),
      )}
    >
      {status}
    </span>
  );
}
