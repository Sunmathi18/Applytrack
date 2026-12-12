import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  Briefcase,
  LayoutDashboard,
  ListChecks,
  PlusCircle,
  BarChart3,
  Info,
  Menu,
  X,
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/applications', label: 'Applications', icon: ListChecks },
  { to: '/applications/new', label: 'Add Application', icon: PlusCircle },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/about', label: 'About', icon: Info },
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderLinks = () =>
    navItems.map(({ to, label, icon: Icon }) => (
      <NavLink
        key={to}
        to={to}
        end={to === '/'}
        onClick={() => setMobileOpen(false)}
        className={({ isActive }) =>
          `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
            isActive
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`
        }
      >
        <Icon className="w-4 h-4 shrink-0" />
        <span>{label}</span>
      </NavLink>
    ));

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between bg-white border-b border-slate-200 px-4 py-3 sticky top-0 z-30">
        <div className="flex items-center gap-2 font-bold text-slate-900">
          <Briefcase className="w-5 h-5 text-indigo-600" />
          <span>ApplyTrack</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-3 space-y-1">
          {renderLinks()}
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-64 bg-white border-r border-slate-200 shrink-0">
        <div className="flex items-center gap-2.5 px-6 py-5 border-b border-slate-200">
          <div className="p-2 rounded-lg bg-indigo-600 text-white">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-slate-900 leading-tight">ApplyTrack</h1>
            <p className="text-xs text-slate-500">Job &amp; Internship Tracker</p>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">{renderLinks()}</nav>
        <div className="p-4 border-t border-slate-200 text-xs text-slate-400">
          Frigga Cloud Assessment
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        <Outlet />
      </main>
    </div>
  );
}
