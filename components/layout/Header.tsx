import { UserCircle } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-8 z-10 sticky top-0">
      <div className="flex items-center gap-6">
        {/* We will make this title dynamic in the future based on the current route */}
        <h2 className="text-2xl font-bold text-blue-800 tracking-tight">Dashboard</h2>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-gray-600">Admin</span>
          <UserCircle className="w-8 h-8 text-slate-400" />
        </div>
      </div>
    </header>
  );
}