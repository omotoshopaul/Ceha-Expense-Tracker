import { NavLink } from 'react-router-dom';
import { DashboardIcon, TransactionsIcon } from './Icons.jsx';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: DashboardIcon, end: true },
  { to: '/transactions', label: 'Transactions', icon: TransactionsIcon, end: false },
];

export default function BottomNav() {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#141414]/95 px-4 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex min-h-12 flex-col items-center justify-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors duration-150 whitespace-nowrap ${
                isActive
                  ? 'bg-[#1c1c1c] text-[#f5f5f5] border border-white/10'
                  : 'border border-transparent text-[#8f8f8f] hover:text-[#f5f5f5]'
              }`
            }
          >
            <Icon className="h-5 w-5 shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
