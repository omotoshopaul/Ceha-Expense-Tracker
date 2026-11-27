import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { DashboardIcon, TransactionsIcon } from './Icons.jsx';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: DashboardIcon, end: true },
  { to: '/transactions', label: 'Transactions', icon: TransactionsIcon, end: false },
];

export function ProfileAvatar({ sizeClass = 'h-16 w-16' }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div
        className={`${sizeClass} flex shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#1c1c1c] text-sm font-medium tracking-wide text-[#f5f5f5]`}
        aria-label="Gift Chinedu"
      >
        GC
      </div>
    );
  }

  return (
    /* replace with Gift's photo; put the file in /public and use /gift.jpg */
    <img
      src="https://placehold.co/160x160/1c1c1c/f5f5f5?text=GC"
      alt="Gift Chinedu"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`${sizeClass} shrink-0 rounded-full border border-white/10 bg-[#1c1c1c] object-cover`}
    />
  );
}

export default function Sidebar() {
  return (
    <aside
      aria-label="Primary navigation"
      className="hidden shrink-0 flex-col border-r border-white/10 px-3 py-8 md:flex md:w-20 md:items-center lg:w-60 lg:items-stretch lg:px-6"
    >
      {/* Profile header */}
      <div className="flex flex-col items-center text-center">
        <ProfileAvatar sizeClass="h-12 w-12 lg:h-20 lg:w-20" />
        <p className="mt-4 hidden text-base font-normal tracking-tight text-[#f5f5f5] lg:block">
          Gift Chinedu
        </p>
      </div>

      {/* Navigation links */}
      <nav className="mt-10 flex flex-col gap-2" aria-label="Main pages">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            aria-label={label}
            title={label}
            className={({ isActive }) =>
              `flex min-h-12 items-center justify-center gap-3 rounded-full px-3 py-3 text-sm font-medium transition-all duration-150 lg:justify-start lg:px-4 whitespace-nowrap ${
                isActive
                  ? 'border border-white/10 bg-[#1c1c1c] text-[#f5f5f5] shadow-sm shadow-black/30'
                  : 'border border-transparent text-[#8f8f8f] hover:bg-white/5 hover:text-[#f5f5f5]'
              }`
            }
          >
            <Icon className="h-5 w-5 shrink-0" />
            <span className="hidden lg:inline">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
