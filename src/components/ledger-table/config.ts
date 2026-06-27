import type { SortField } from '@/types';

export type LedgerColumnKey = SortField | 'notes' | 'select' | 'actions';

export interface LedgerColumn {
  key: LedgerColumnKey;
  label: string;
  sortable?: boolean;
}

export const COLUMNS: LedgerColumn[] = [
  { key: 'select', label: '', sortable: false },
  { key: 'client', label: '客户', sortable: true },
  { key: 'date', label: '日期', sortable: true },
  { key: 'type', label: '类型', sortable: true },
  { key: 'quantity', label: '数量', sortable: true },
  { key: 'unitPrice', label: '单价', sortable: true },
  { key: 'amount', label: '金额', sortable: true },
  { key: 'usd', label: 'USDT', sortable: true },
  { key: 'status', label: '状态', sortable: true },
  { key: 'channel', label: '渠道', sortable: true },
  { key: 'notes', label: '备注', sortable: false },
  { key: 'actions', label: '操作', sortable: false },
];

export const COLUMN_WIDTHS: Partial<Record<LedgerColumnKey, string>> = {
  select: 'w-9',
  client: 'w-[7%]',
  date: 'w-[10%]',
  type: 'w-[8%]',
  quantity: 'w-[6%]',
  unitPrice: 'w-[7%]',
  amount: 'w-[8%]',
  usd: 'w-[6%]',
  status: 'w-[8%]',
  channel: 'w-[9%]',
  notes: 'w-[15%]',
  actions: 'w-[10%]',
};

export const COMPACT_COLUMNS = new Set<LedgerColumnKey>([
  'client',
  'date',
  'amount',
  'usd',
]);

export const CENTERED_COLUMNS = new Set<LedgerColumnKey>([
  'date',
  'type',
  'quantity',
  'unitPrice',
  'amount',
  'usd',
]);

export const MOBILE_SORTS: { field: SortField; label: string }[] = [
  { field: 'date', label: '日期' },
  { field: 'amount', label: '金额' },
  { field: 'client', label: '客户' },
];

export function isSortableColumn(column: LedgerColumn): column is LedgerColumn & { key: SortField } {
  return Boolean(column.sortable)
    && column.key !== 'notes'
    && column.key !== 'select'
    && column.key !== 'actions';
}
