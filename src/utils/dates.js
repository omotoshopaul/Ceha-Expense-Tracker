// Native JavaScript Date utilities only.
// All transaction dates are stored as local "YYYY-MM-DD" strings to avoid
// UTC timezone off-by-one-day bugs caused by Date.prototype.toISOString().

const displayDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
});

const shortDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

const monthYearFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
});

export function padTwo(num) {
  return String(num).padStart(2, '0');
}

export function formatLocalDateString(year, monthIndex, day) {
  return `${year}-${padTwo(monthIndex + 1)}-${padTwo(day)}`;
}

export function getTodayDateString() {
  const now = new Date();
  return formatLocalDateString(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );
}

export function getCurrentYearMonth() {
  const now = new Date();
  return {
    year: now.getFullYear(),
    monthIndex: now.getMonth(),
  };
}

export function isValidDateString(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [yearStr, monthStr, dayStr] = value.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }

  const parsed = new Date(year, month - 1, day);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}

export function parseDateString(dateStr) {
  if (!isValidDateString(dateStr)) {
    return null;
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function formatDisplayDate(dateStr) {
  const date = parseDateString(dateStr);
  if (!date) return dateStr || '';
  return displayDateFormatter.format(date);
}

export function formatShortDate(dateStr) {
  const date = parseDateString(dateStr);
  if (!date) return dateStr || '';
  return shortDateFormatter.format(date);
}

export function formatMonthYear(year, monthIndex) {
  return monthYearFormatter.format(new Date(year, monthIndex, 1));
}

export function getDaysInMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

export function getMonthKey(year, monthIndex) {
  return `${year}-${padTwo(monthIndex + 1)}`;
}

export function getDateMonthKey(dateStr) {
  if (typeof dateStr !== 'string' || dateStr.length < 7) return '';
  return dateStr.slice(0, 7);
}

export function parseMonthKey(monthKey) {
  const [yearStr, monthStr] = monthKey.split('-');
  return {
    year: Number(yearStr),
    monthIndex: Number(monthStr) - 1,
  };
}

export function getPreviousMonth(year, monthIndex) {
  if (monthIndex === 0) {
    return { year: year - 1, monthIndex: 11 };
  }
  return { year, monthIndex: monthIndex - 1 };
}

export function getNextMonth(year, monthIndex) {
  if (monthIndex === 11) {
    return { year: year + 1, monthIndex: 0 };
  }
  return { year, monthIndex: monthIndex + 1 };
}

export function compareYearMonth(a, b) {
  if (a.year !== b.year) {
    return a.year - b.year;
  }
  return a.monthIndex - b.monthIndex;
}
