import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-background flex" dir="rtl">
      <Sidebar />
      <main className="flex-1 mr-64 min-h-screen overflow-auto">
        <div className="p-6 max-w-screen-xl mx-auto animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
}