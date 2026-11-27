import { generateId } from './constants.js';
import {
  formatLocalDateString,
  getCurrentYearMonth,
  getDaysInMonth,
  getPreviousMonth,
} from './dates.js';

function clampDay(year, monthIndex, targetDay, maxDay) {
  const daysInMonth = getDaysInMonth(year, monthIndex);
  const ceiling = maxDay ? Math.min(daysInMonth, maxDay) : daysInMonth;
  return Math.max(1, Math.min(targetDay, ceiling));
}

export function createSampleTransactions() {
  const now = new Date();
  const todayDay = now.getDate();
  const { year: curYear, monthIndex: curMonth } = getCurrentYearMonth();
  const { year: prevYear, monthIndex: prevMonth } = getPreviousMonth(
    curYear,
    curMonth
  );

  // Spread current-month dates cleanly across days up to today
  const curDate = (fraction) => {
    const day = Math.max(1, Math.round(fraction * todayDay));
    return formatLocalDateString(
      curYear,
      curMonth,
      clampDay(curYear, curMonth, day, todayDay)
    );
  };

  const prevDate = (day) =>
    formatLocalDateString(
      prevYear,
      prevMonth,
      clampDay(prevYear, prevMonth, day)
    );

  const baseTime = Date.now() - 1000 * 60 * 60 * 24 * 45;

  const rawItems = [
    // Previous month transactions
    {
      title: 'Monthly Salary',
      amount: 450000,
      type: 'income',
      category: 'Salary',
      date: prevDate(2),
    },
    {
      title: 'Apartment Rent Savings',
      amount: 140000,
      type: 'expense',
      category: 'Bills',
      date: prevDate(4),
    },
    {
      title: 'Market & Shoprite Groceries',
      amount: 48500,
      type: 'expense',
      category: 'Food',
      date: prevDate(8),
    },
    {
      title: 'IKEDC Electricity Token',
      amount: 26000,
      type: 'expense',
      category: 'Bills',
      date: prevDate(12),
    },
    {
      title: 'UI Design Freelance Project',
      amount: 135000,
      type: 'income',
      category: 'Business',
      date: prevDate(16),
    },
    {
      title: 'Fuel & Bolt Rides',
      amount: 34000,
      type: 'expense',
      category: 'Transport',
      date: prevDate(19),
    },
    {
      title: 'Cinema & Weekend Hangout',
      amount: 22500,
      type: 'expense',
      category: 'Entertainment',
      date: prevDate(24),
    },

    // Current month transactions (never in the future)
    {
      title: 'Monthly Salary',
      amount: 450000,
      type: 'income',
      category: 'Salary',
      date: curDate(0.08),
    },
    {
      title: 'Supermarket Groceries',
      amount: 42800,
      type: 'expense',
      category: 'Food',
      date: curDate(0.2),
    },
    {
      title: 'MTN Fiber & Mobile Data',
      amount: 21500,
      type: 'expense',
      category: 'Bills',
      date: curDate(0.32),
    },
    {
      title: 'Fuel & Commute Transport',
      amount: 28000,
      type: 'expense',
      category: 'Transport',
      date: curDate(0.45),
    },
    {
      title: 'Frontend Workshop Course',
      amount: 35000,
      type: 'expense',
      category: 'Education',
      date: curDate(0.56),
    },
    {
      title: 'Pharmacy & Routine Checkup',
      amount: 18500,
      type: 'expense',
      category: 'Health',
      date: curDate(0.68),
    },
    {
      title: 'Brand Website Consultation',
      amount: 95000,
      type: 'income',
      category: 'Business',
      date: curDate(0.78),
    },
    {
      title: 'Dinner & Eating Out',
      amount: 16400,
      type: 'expense',
      category: 'Food',
      date: curDate(0.88),
    },
    {
      title: 'New Workwear & Essentials',
      amount: 38000,
      type: 'expense',
      category: 'Shopping',
      date: curDate(0.96),
    },
  ];

  return rawItems.map((item, index) => ({
    ...item,
    id: generateId(),
    createdAt: baseTime + index * 1000 * 60 * 15,
  }));
}
