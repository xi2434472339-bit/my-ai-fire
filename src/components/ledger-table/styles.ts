export function isUnsettled(status: string): boolean {
  return status === '未结';
}

export function rowClass(status: string): string {
  return status === '已结账'
    ? 'bg-ledger-settled text-ledger-settledText dark:bg-pink-950/30 dark:text-pink-300'
    : 'bg-ledger-unsettled text-ledger-unsettledText dark:bg-green-950/30 dark:text-green-300';
}

export function cardBorderClass(status: string): string {
  return status === '已结账'
    ? 'border-l-pink-300 dark:border-l-pink-700'
    : 'border-l-green-300 dark:border-l-green-700';
}

export function mobileStatusPillClass(status: string): string {
  return status === '已结账'
    ? 'bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-200'
    : 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-200';
}

export function desktopStatusPillClass(status: string): string {
  return status === '已结账'
    ? 'bg-pink-200 text-pink-800 dark:bg-pink-900 dark:text-pink-200'
    : 'bg-green-200 text-green-800 dark:bg-green-900 dark:text-green-200';
}
