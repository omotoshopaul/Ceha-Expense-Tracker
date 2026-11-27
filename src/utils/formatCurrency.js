const ngnFormatter = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatCurrency(amount) {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric)) {
    return ngnFormatter.format(0);
  }
  return ngnFormatter.format(numeric);
}

export function formatSignedCurrency(amount, type) {
  const formatted = formatCurrency(Math.abs(Number(amount) || 0));
  if (type === 'income') {
    return `+ ${formatted}`;
  }
  return `\u2212 ${formatted}`;
}

export function formatNetCurrency(amount) {
  const numeric = Number(amount) || 0;
  if (numeric > 0) {
    return `+ ${formatCurrency(numeric)}`;
  }
  if (numeric < 0) {
    return `\u2212 ${formatCurrency(Math.abs(numeric))}`;
  }
  return formatCurrency(0);
}

export function formatCompactAxisValue(value) {
  const numeric = Number(value) || 0;
  if (numeric === 0) return '0';
  if (numeric >= 1_000_000) {
    const millions = numeric / 1_000_000;
    return `${Number.isInteger(millions) ? millions : millions.toFixed(1)}M`;
  }
  if (numeric >= 1_000) {
    const thousands = numeric / 1_000;
    return `${Number.isInteger(thousands) ? thousands : thousands.toFixed(1)}K`;
  }
  return String(Math.round(numeric));
}
