import { getTodayDateString } from './dates.js';

const FORMULA_PREFIXES = ['=', '+', '-', '@'];

function protectFormulaInjection(value) {
  const text = String(value ?? '');
  if (text.length > 0 && FORMULA_PREFIXES.includes(text[0])) {
    return `'${text}`;
  }
  return text;
}

function escapeCsvField(value) {
  const text = String(value ?? '');
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function buildTransactionsCsv(transactions) {
  const sortedAscending = [...transactions].sort((a, b) => {
    if (a.date !== b.date) {
      return a.date.localeCompare(b.date);
    }
    return (a.createdAt || 0) - (b.createdAt || 0);
  });

  const header = 'Date,Title,Type,Category,Amount';
  const rows = sortedAscending.map((tx) => {
    const safeTitle = escapeCsvField(protectFormulaInjection(tx.title));
    const safeCategory = escapeCsvField(protectFormulaInjection(tx.category));
    const safeType = escapeCsvField(tx.type);
    const safeDate = escapeCsvField(tx.date);
    const plainAmount = Number(tx.amount).toFixed(2);

    return [safeDate, safeTitle, safeType, safeCategory, plainAmount].join(',');
  });

  return [header, ...rows].join('\r\n');
}

export function getCsvFilename(dateFrom, dateTo) {
  const today = getTodayDateString();
  if (dateFrom && dateTo) {
    return `expense-tracker_${dateFrom}_to_${dateTo}.csv`;
  }
  if (dateFrom) {
    return `expense-tracker_${dateFrom}_to_${today}.csv`;
  }
  if (dateTo) {
    return `expense-tracker_start_to_${dateTo}.csv`;
  }
  return `expense-tracker_${today}.csv`;
}

export function downloadTransactionsCsv(transactions, { dateFrom = '', dateTo = '' } = {}) {
  const csvBody = buildTransactionsCsv(transactions);
  // Prepend UTF-8 BOM so Excel opens Naira/UTF-8 text cleanly
  const blob = new Blob(['\uFEFF' + csvBody], {
    type: 'text/csv;charset=utf-8;',
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = getCsvFilename(dateFrom, dateTo);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
