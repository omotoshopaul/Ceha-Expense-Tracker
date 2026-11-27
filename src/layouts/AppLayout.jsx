import { Outlet } from 'react-router-dom';
import Sidebar, { ProfileAvatar } from '../components/Sidebar.jsx';
import BottomNav from '../components/BottomNav.jsx';

export default function AppLayout() {
  return (
    <div className="min-h-[100dvh] bg-[#0a0a0a] text-[#f5f5f5] md:p-5 lg:p-8">
      <div className="mx-auto flex min-h-[100dvh] w-full max-w-[1440px] flex-col bg-[#141414] md:min-h-[calc(100dvh-2.5rem)] md:flex-row md:overflow-hidden md:rounded-[32px] md:border md:border-white/10 md:shadow-2xl md:shadow-black/60 lg:min-h-[calc(100dvh-4rem)]">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Mobile profile header (<768px) */}
          <header className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5 sm:px-6 md:hidden">
            <ProfileAvatar sizeClass="h-9 w-9" />
            <span className="text-sm font-normal tracking-tight text-[#f5f5f5]">
              Gift Chinedu
            </span>
          </header>

          {/* Main page content with bottom safe-area clearance on mobile */}
          <main className="min-w-0 flex-1 px-4 pt-5 pb-[calc(7.5rem+env(safe-area-inset-bottom))] sm:px-6 md:px-8 md:py-8 lg:px-10 lg:py-9">
            <Outlet />
          </main>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
