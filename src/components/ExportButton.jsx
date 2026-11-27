import { useState, useEffect, useRef } from 'react';
import { DownloadIcon } from './Icons.jsx';
import { downloadTransactionsCsv } from '../utils/csv.js';

export default function ExportButton({
  transactions,
  dateFrom,
  dateTo,
  disabled = false,
}) {
  const [statusMessage, setStatusMessage] = useState('');
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const count = transactions.length;
  const isDisabled = disabled || count === 0;

  function handleExport() {
    if (isDisabled) return;

    downloadTransactionsCsv(transactions, { dateFrom, dateTo });

    const label = count === 1 ? 'transaction' : 'transactions';
    setStatusMessage(`Exported ${count} ${label}`);

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setStatusMessage('');
    }, 3500);
  }

  return (
    <div className="flex flex-col items-stretch gap-1.5 sm:items-end">
      <button
        type="button"
        onClick={handleExport}
        disabled={isDisabled}
        title={isDisabled ? 'No transactions available to export' : undefined}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#f5f5f5] px-5 py-2.5 text-sm font-semibold text-[#0a0a0a] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 whitespace-nowrap"
      >
        <DownloadIcon className="h-4 w-4 shrink-0" />
        <span>Export CSV ({count})</span>
      </button>

      {isDisabled && !statusMessage && (
        <span className="text-center text-xs text-[#8f8f8f] sm:text-right">
          No matching transactions to export
        </span>
      )}

      <div aria-live="polite" aria-atomic="true" className="min-h-4">
        {statusMessage && (
          <p className="text-center text-xs font-medium text-[#f5f5f5] sm:text-right">
            {statusMessage}
          </p>
        )}
      </div>
    </div>
  );
}
