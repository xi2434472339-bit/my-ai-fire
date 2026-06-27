import { formatNumber, formatRmb, formatUsd } from '@/lib/format';
import type { Summary } from '@/types';

interface DashboardProps {
  summary: Summary;
}

export function Dashboard({ summary }: DashboardProps) {
  return (
    <div className="rounded-lg border-2 border-amber-300 bg-ledger-summary p-3 shadow-sm dark:border-amber-600 dark:bg-amber-950/40 sm:p-4">
      <div className="mb-3 text-center text-sm font-bold text-slate-800 dark:text-amber-100">
        未结汇总 / 总额
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs sm:gap-x-6 sm:gap-y-2 sm:text-sm">
        <div className="min-w-0 rounded-md bg-white/45 p-2 dark:bg-slate-900/20 sm:flex sm:justify-between sm:gap-2 sm:bg-transparent sm:p-0">
          <span className="block text-slate-700 dark:text-slate-300">未结金额（元）</span>
          <span className="block break-all font-bold text-ledger-unsettledText sm:text-right">
            {formatNumber(summary.unsettledRmb)}
          </span>
        </div>
        <div className="min-w-0 rounded-md bg-white/45 p-2 dark:bg-slate-900/20 sm:flex sm:justify-between sm:gap-2 sm:bg-transparent sm:p-0">
          <span className="block text-slate-700 dark:text-slate-300">折合 USTD</span>
          <span className="block break-all font-bold text-ledger-unsettledText sm:text-right">
            {formatUsd(summary.unsettledUsd)}
          </span>
        </div>
        <div className="min-w-0 rounded-md bg-white/45 p-2 dark:bg-slate-900/20 sm:flex sm:justify-between sm:gap-2 sm:bg-transparent sm:p-0">
          <span className="block text-slate-700 dark:text-slate-300">已结金额（元）</span>
          <span className="block break-all font-bold text-ledger-settledText sm:text-right">
            {formatNumber(summary.settledRmb)}
          </span>
        </div>
        <div className="min-w-0 rounded-md bg-white/45 p-2 dark:bg-slate-900/20 sm:flex sm:justify-between sm:gap-2 sm:bg-transparent sm:p-0">
          <span className="block text-slate-700 dark:text-slate-300">总计（元）</span>
          <span className="block break-all font-bold text-slate-900 dark:text-white sm:text-right">
            {formatNumber(summary.totalRmb)}
          </span>
        </div>
      </div>
    </div>
  );
}

export function FooterSummary({ summary }: DashboardProps) {
  return (
    <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg border border-slate-200 bg-white p-3 text-sm shadow-sm dark:border-slate-700 dark:bg-slate-900 md:grid-cols-4 md:p-4">
      <div className="min-w-0">
        <div className="text-slate-500 dark:text-slate-400">总金额</div>
        <div className="break-all text-base font-bold md:text-lg">{formatRmb(summary.totalRmb)}</div>
      </div>
      <div className="min-w-0">
        <div className="text-slate-500 dark:text-slate-400">已结金额</div>
        <div className="break-all text-base font-bold text-ledger-settledText md:text-lg">
          {formatRmb(summary.settledRmb)}
        </div>
      </div>
      <div className="min-w-0">
        <div className="text-slate-500 dark:text-slate-400">未结金额</div>
        <div className="break-all text-base font-bold text-ledger-unsettledText md:text-lg">
          {formatRmb(summary.unsettledRmb)}
        </div>
      </div>
      <div className="min-w-0">
        <div className="text-slate-500 dark:text-slate-400">未结折合 USD</div>
        <div className="break-all text-base font-bold text-ledger-unsettledText md:text-lg">
          {formatUsd(summary.unsettledUsd)}
        </div>
      </div>
    </div>
  );
}
