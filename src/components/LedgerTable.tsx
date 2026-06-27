import { useState } from 'react';
import { useLedgerStore } from '@/store/useLedgerStore';
import type { LedgerRecord } from '@/types';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { DesktopLedgerTable } from '@/components/ledger-table/DesktopLedgerTable';
import { MobileLedgerCards } from '@/components/ledger-table/MobileLedgerCards';

interface LedgerTableProps {
  records: LedgerRecord[];
  onEdit: (record: LedgerRecord) => void;
}

export function LedgerTable({ records, onEdit }: LedgerTableProps) {
  const sortField = useLedgerStore((s) => s.sortField);
  const sortDirection = useLedgerStore((s) => s.sortDirection);
  const selectedIds = useLedgerStore((s) => s.selectedIds);
  const setSort = useLedgerStore((s) => s.setSort);
  const toggleSelect = useLedgerStore((s) => s.toggleSelect);
  const selectAll = useLedgerStore((s) => s.selectAll);
  const clearSelection = useLedgerStore((s) => s.clearSelection);
  const deleteRecord = useLedgerStore((s) => s.deleteRecord);
  const settleRecord = useLedgerStore((s) => s.settleRecord);
  const hideChannelColumn = useLedgerStore((s) => s.hideChannelColumn);

  const [deleteTarget, setDeleteTarget] = useState<LedgerRecord | null>(null);
  const [settleTarget, setSettleTarget] = useState<LedgerRecord | null>(null);

  const allIds = records.map((r) => r.id);
  const allSelected = records.length > 0 && records.every((r) => selectedIds.includes(r.id));

  const handleSelectAll = () => {
    if (allSelected) clearSelection();
    else selectAll(allIds);
  };

  return (
    <>
      <MobileLedgerCards
        records={records}
        selectedIds={selectedIds}
        allSelected={allSelected}
        hideChannelColumn={hideChannelColumn}
        sortField={sortField}
        sortDirection={sortDirection}
        onSelectAll={handleSelectAll}
        onSort={setSort}
        onToggleSelect={toggleSelect}
        onEdit={onEdit}
        onDelete={setDeleteTarget}
        onSettle={setSettleTarget}
      />

      <DesktopLedgerTable
        records={records}
        selectedIds={selectedIds}
        allSelected={allSelected}
        hideChannelColumn={hideChannelColumn}
        sortField={sortField}
        sortDirection={sortDirection}
        onSelectAll={handleSelectAll}
        onSort={setSort}
        onToggleSelect={toggleSelect}
        onEdit={onEdit}
        onDelete={setDeleteTarget}
        onSettle={setSettleTarget}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteRecord(deleteTarget.id)}
        title="删除记录"
        description={deleteTarget ? `确定要删除「${deleteTarget.client}」的这条记录吗？删除后可在回收站找回，30 天内有效。` : ''}
        confirmLabel="移入回收站"
        variant="danger"
      />

      <ConfirmDialog
        open={settleTarget !== null}
        onClose={() => setSettleTarget(null)}
        onConfirm={() => settleTarget && settleRecord(settleTarget.id)}
        title="确认结账"
        description={settleTarget ? `确定要将「${settleTarget.client}」的这条记录标记为已结账吗？结账后状态无法撤销。` : ''}
        confirmLabel="确认结账"
        variant="warning"
      />
    </>
  );
}
