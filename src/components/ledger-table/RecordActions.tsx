import { CheckCircle, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { LedgerRecord } from '@/types';
import { isUnsettled } from '@/components/ledger-table/styles';

interface RecordActionsProps {
  record: LedgerRecord;
  variant: 'mobile' | 'desktop';
  onEdit: (record: LedgerRecord) => void;
  onDelete: (record: LedgerRecord) => void;
  onSettle: (record: LedgerRecord) => void;
}

export function RecordActions({
  record,
  variant,
  onEdit,
  onDelete,
  onSettle,
}: RecordActionsProps) {
  if (variant === 'mobile') {
    return (
      <div className="mt-3 grid grid-cols-3 gap-2">
        {isUnsettled(record.status) && (
          <Button
            variant="outline"
            size="sm"
            className="text-green-700 dark:text-green-400"
            onClick={() => onSettle(record)}
          >
            <CheckCircle className="h-3.5 w-3.5" />
            结账
          </Button>
        )}
        <Button
          variant="outline"
          size="sm"
          className={isUnsettled(record.status) ? '' : 'col-start-2'}
          onClick={() => onEdit(record)}
        >
          <Pencil className="h-3.5 w-3.5" />
          编辑
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
          onClick={() => onDelete(record)}
        >
          <Trash2 className="h-3.5 w-3.5" />
          删除
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-1">
      {isUnsettled(record.status) && (
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-green-700 hover:bg-green-100 dark:text-green-400"
          onClick={(e) => {
            e.stopPropagation();
            onSettle(record);
          }}
          title="一键结账"
        >
          <CheckCircle className="h-3.5 w-3.5" />
        </Button>
      )}
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7"
        onClick={() => onEdit(record)}
        title="编辑"
      >
        <Pencil className="h-3.5 w-3.5" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
        onClick={() => onDelete(record)}
        title="删除"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}
