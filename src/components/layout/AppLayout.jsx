import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-background flex" dir="rtl">
      <Sidebar />
      {/* Desktop: offset for sidebar. Mobile: offset for top bar */}
      <main className="flex-1 md:mr-64 min-h-screen overflow-auto pt-14 md:pt-0">
        <div className="p-4 md:p-7 max-w-screen-xl mx-auto animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
}