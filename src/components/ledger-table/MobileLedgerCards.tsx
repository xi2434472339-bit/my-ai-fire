import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { formatDateChinese, formatRmb, formatUsd } from '@/lib/format';
import type { LedgerRecord, SortDirection, SortField } from '@/types';
import { ChannelBadge } from '@/components/ledger-table/ChannelBadge';
import { MOBILE_SORTS } from '@/components/ledger-table/config';
import { RecordActions } from '@/components/ledger-table/RecordActions';
import { SortIcon } from '@/components/ledger-table/SortIcon';
import { StatusPill } from '@/components/ledger-table/StatusPill';
import { cardBorderClass } from '@/components/ledger-table/styles';

interface MobileLedgerCardsProps {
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

export function MobileLedgerCards({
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
}: MobileLedgerCardsProps) {
  return (
    <div className="space-y-3 md:hidden">
      <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={onSelectAll}
              className="h-4 w-4 rounded"
              aria-label="全选当前列表"
            />
            全选当前列表
          </label>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {selectedIds.length > 0 ? `已选 ${selectedIds.length} 条` : `共 ${records.length} 条`}
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {MOBILE_SORTS.map((item) => (
            <Button
              key={item.field}
              variant={sortField === item.field ? 'default' : 'outline'}
              size="sm"
              onClick={() => onSort(item.field)}
            >
              {item.label}
              <SortIcon active={sortField === item.field} direction={sortDirection} />
            </Button>
          ))}
        </div>
      </div>

      {records.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
          暂无数据，点击「新增记录」开始记账
        </div>
      ) : (
        records.map((record) => {
          const selected = selectedIds.includes(record.id);

          return (
            <article
              key={record.id}
              className={cn(
                'rounded-lg border border-l-4 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900',
                cardBorderClass(record.status),
                selected && 'ring-2 ring-blue-400',
              )}
            >
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => onToggleSelect(record.id)}
                  className="mt-1 h-4 w-4 shrink-0 rounded"
                  aria-label={`选择 ${record.client}`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="break-words text-base font-semibold text-slate-900 dark:text-white">
                        {record.client}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {formatDateChinese(record.date)} · {record.type || '未填写类型'}
                      </p>
                    </div>
                    <StatusPill status={record.status} variant="mobile" />
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                    <div className="rounded-md bg-slate-50 p-2 dark:bg-slate-800">
                      <div className="text-xs text-slate-500 dark:text-slate-400">金额</div>
                      <div className="break-all font-semibold text-slate-900 dark:text-white">
                        {formatRmb(record.amount)}
                      </div>
                    </div>
                    <div className="rounded-md bg-slate-50 p-2 dark:bg-slate-800">
                      <div className="text-xs text-slate-500 dark:text-slate-400">USDT</div>
                      <div className="break-all font-semibold text-slate-900 dark:text-white">
                        {formatUsd(record.usd)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">数量</div>
                      <div className="font-medium">{record.quantity}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">单价</div>
                      <div className="font-medium">{record.unitPrice}</div>
                    </div>
                  </div>

                  {!hideChannelColumn && (
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                      <span className="text-xs text-slate-500 dark:text-slate-400">渠道</span>
                      <ChannelBadge channel={record.channel} variant="mobile" />
                    </div>
                  )}

                  {record.notes && (
                    <p className="mt-2 break-words text-sm text-slate-600 dark:text-slate-300">
                      {record.notes}
                    </p>
                  )}

                  <RecordActions
                    record={record}
                    variant="mobile"
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onSettle={onSettle}
                  />
                </div>
              </div>
            </article>
          );
        })
      )}
    </div>
  );
}
