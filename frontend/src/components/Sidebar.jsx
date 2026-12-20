import React from 'react';
import {
  LayoutDashboard,
  Users,
  GitBranch,
  Settings,
  Contact,
  Menu,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'contacts', label: 'All Contacts', icon: Users },
  { id: 'devops', label: 'DevOps Integration', icon: GitBranch },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ activePage, onNavigate, mobileOpen, setMobileOpen }) {
  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between bg-navy-900 text-white px-4 py-3">
        <div className="flex items-center gap-2 font-semibold text-lg">
          <Contact className="w-6 h-6 text-purple-400" />
          <span>SmartContact</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="p-1.5 rounded-lg hover:bg-navy-800"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          mobileOpen ? 'block' : 'hidden'
        } lg:block w-full lg:w-64 bg-navy-900 text-white flex-shrink-0 lg:min-h-screen`}
      >
        <div className="hidden lg:flex items-center gap-3 px-6 py-6 border-b border-navy-800">
          <div className="p-2 bg-purple-600 rounded-xl">
            <Contact className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">SmartContact</h1>
            <p className="text-xs text-slate-400">DevOps Edition</p>
          </div>
        </div>

        <nav className="p-4 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              activePage === item.id ||
              (activePage === 'details' && item.id === 'contacts');
            return (
              <button
                key={item.id}
                data-testid={`nav-${item.id}`}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-navy-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
