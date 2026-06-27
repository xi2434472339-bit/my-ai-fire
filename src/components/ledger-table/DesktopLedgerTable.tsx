import { ChannelBadge } from '@/components/ledger-table/ChannelBadge';
import {
  CENTERED_COLUMNS,
  COLUMNS,
  COLUMN_WIDTHS,
  COMPACT_COLUMNS,
  isSortableColumn,
} from '@/components/ledger-table/config';
import { RecordActions } from '@/components/ledger-table/RecordActions';
import { SortIcon } from '@/components/ledger-table/SortIcon';
import { StatusPill } from '@/components/ledger-table/StatusPill';
import { rowClass } from '@/components/ledger-table/styles';
import { cn } from '@/lib/utils';
import { formatDateChinese, formatRmb, formatUsd } from '@/lib/format';
import type { LedgerRecord, SortDirection, SortField } from '@/types';

interface DesktopLedgerTableProps {
  records: LedgerRecord[];
  selectedIds: string[];
  allSelected: boolean;
  hideChannelColumn: boolean;
  sortField: SortField;
  sortDirection: SortDirection;
  onSelectAll: () => void;
  onSort: (field: SortField) => void;
  onToggleSelect: (id: string) => void;
  onEdit: (record: LedgerRecord) => void;
  onDelete: (record: LedgerRecord) => void;
  onSettle: (record: LedgerRecord) => void;
}

export function DesktopLedgerTable({
  records,
  selectedIds,
  allSelected,
  hideChannelColumn,
  sortField,
  sortDirection,
  onSelectAll,
  onSort,
  onToggleSelect,
  onEdit,
  onDelete,
  onSettle,
}: DesktopLedgerTableProps) {
  const visibleColumns = hideChannelColumn
    ? COLUMNS.filter((col) => col.key !== 'channel')
    : COLUMNS;

  return (
    <div className="hidden overflow-hidden rounded-lg border border-slate-200 shadow-sm dark:border-slate-700 md:block">
      <div className="overflow-hidden">
        <table className="w-full table-fixed border-collapse text-sm">
          <thead>
            <tr className="bg-ledger-header text-white">
              {visibleColumns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    'whitespace-nowrap px-2 py-2.5 text-left font-semibold',
                    col.sortable && 'cursor-pointer select-none hover:bg-blue-900/50',
                    COLUMN_WIDTHS[col.key],
                    col.key === 'notes' && hideChannelColumn && 'w-[24%]',
                    COMPACT_COLUMNS.has(col.key) && 'px-1',
                    col.key !== 'notes'
                      && col.key !== 'select'
                      && col.key !== 'actions'
                      && CENTERED_COLUMNS.has(col.key)
                      && 'text-center',
                    col.key === 'select' && 'w-10 text-center',
                    col.key === 'actions' && 'text-center',
                  )}
                  onClick={() => {
                    if (isSortableColumn(col)) {
                      onSort(col.key);
                    }
                  }}
                >
                  {col.key === 'select' ? (
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={onSelectAll}
                      className="h-4 w-4 rounded"
                      aria-label="全选"
                    />
                  ) : (
                    <>
                      {col.label}
                      {col.sortable && (
                        <SortIcon
                          active={sortField === col.key}
                          direction={sortDirection}
                        />
                      )}
                    </>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {records.length === 0 ? (
              <tr>
                <td colSpan={visibleColumns.length} className="px-4 py-12 text-center text-slate-500">
                  暂无数据，点击「新增记录」开始记账
                </td>
              </tr>
            ) : (
              records.map((record) => {
                const selected = selectedIds.includes(record.id);

                return (
                  <tr
                    key={record.id}
                    className={cn(
                      'border-t border-slate-200/60 transition-colors dark:border-slate-700/60',
                      rowClass(record.status),
                      selected && 'ring-2 ring-inset ring-blue-400',
                    )}
                  >
                    <td className="px-3 py-2 text-center">
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => onToggleSelect(record.id)}
                        className="h-4 w-4 rounded"
                      />
                    </td>
                    <td className="px-1 py-2 font-medium">{record.client}</td>
                    <td className="whitespace-nowrap px-1 py-2 text-center">{formatDateChinese(record.date)}</td>
                    <td className="px-3 py-2 text-center">{record.type}</td>
                    <td className="px-2 py-2 text-center">{record.quantity}</td>
                    <td className="px-2 py-2 text-center">{record.unitPrice}</td>
                    <td className="px-1 py-2 text-center font-semibold">{formatRmb(record.amount)}</td>
                    <td className="px-1 py-2 text-center">{formatUsd(record.usd)}</td>
                    <td className="px-2 py-2">
                      <StatusPill status={record.status} variant="desktop" />
                    </td>
                    {!hideChannelColumn && (
                      <td className="truncate px-2 py-2" title={record.channel || '未安排'}>
                        <ChannelBadge channel={record.channel} variant="desktop" />
                      </td>
                    )}
                    <td className="whitespace-normal break-words px-2 py-2" title={record.notes}>
                      {record.notes}
                    </td>
                    <td className="px-2 py-2">
                      <RecordActions
                        record={record}
                        variant="desktop"
                        onEdit={onEdit}
                        onDelete={onDelete}
                        onSettle={onSettle}
                      />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
