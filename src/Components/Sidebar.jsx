import { useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import {
  LayoutDashboard,
  Box,
  AlertTriangle,
  Wrench,
  Clock,
  QrCode,
  Menu,
  X,
  RotateCcw,
  Zap,
  LogOut,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['admin'] },
  { to: '/technician/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['technician'] },
  { to: '/admin/assets', icon: Box, label: 'Assets', roles: ['admin'] },
  { to: '/admin/issues', icon: AlertTriangle, label: 'Issues', roles: ['admin'] },
  { to: '/technician/issues', icon: AlertTriangle, label: 'Issues', roles: ['technician'] },
  { to: '/admin/maintenance', icon: Wrench, label: 'Maintenance', roles: ['admin'] },
  { to: '/technician/maintenance', icon: Wrench, label: 'Maintenance', roles: ['technician'] },
  { to: '/admin/history', icon: Clock, label: 'History', roles: ['admin'] },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { resetDemoData, stats } = useApp();
  const { user, logout } = useAuth();
  const location = useLocation();

  const isPublicPage = location.pathname.startsWith('/asset/') || location.pathname.startsWith('/public/home');
  if (isPublicPage || user?.role === 'public') return null;

  const filteredNavItems = navItems.filter(item => item.roles.includes(user?.role));

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-slate-800/80 backdrop-blur-sm text-white p-2.5 rounded-xl shadow-lg border border-slate-700/50 hover:bg-slate-700 transition-colors"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-50 flex flex-col
          bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950
          border-r border-slate-800/60 shadow-2xl shadow-black/30
          transition-all duration-300 ease-in-out
          ${collapsed ? 'w-20' : 'w-[260px]'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 h-[72px] border-b border-slate-800/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Zap size={18} className="text-white" />
            </div>
            {!collapsed && (
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white tracking-wide">MaintainIQ</span>
                <span className="text-[10px] text-slate-500 font-medium tracking-widest uppercase">AI Platform</span>
              </div>
            )}
          </div>
          {/* Desktop collapse */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex text-slate-500 hover:text-white transition-colors p-1 rounded-lg hover:bg-slate-800"
          >
            <Menu size={16} />
          </button>
          {/* Mobile close */}
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden text-slate-500 hover:text-white transition-colors p-1"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {!collapsed && (
            <p className="px-3 mb-3 text-[10px] font-semibold text-slate-500 uppercase tracking-[0.15em]">
              Navigation
            </p>
          )}
          {filteredNavItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/' || to === '/admin/dashboard' || to === '/technician/dashboard'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                ${isActive
                  ? 'bg-gradient-to-r from-violet-500/15 to-indigo-500/10 text-violet-400 shadow-sm border border-violet-500/10'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }
                ${collapsed ? 'justify-center' : ''}
              `}
            >
              <Icon size={19} className="shrink-0 group-hover:scale-110 transition-transform" />
              {!collapsed && <span>{label}</span>}
              {!collapsed && label === 'Issues' && stats.openIssues > 0 && (
                <span className="ml-auto text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full font-semibold">
                  {stats.openIssues}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Quick Stats */}
        {!collapsed && (
          <div className="px-4 py-3 mx-3 mb-3 rounded-xl bg-slate-800/40 border border-slate-700/30">
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2">Quick Stats</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="text-center">
                <p className="text-lg font-bold text-emerald-400">{stats.operational}</p>
                <p className="text-[10px] text-slate-500">Active</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-red-400">{stats.criticalIssues}</p>
                <p className="text-[10px] text-slate-500">Critical</p>
              </div>
            </div>
          </div>
        )}

        {/* Footer (Reset & User) */}
        <div className="px-3 pb-4 border-t border-slate-800/60 pt-3">
          <button
            onClick={() => {
              if (window.confirm('Reset all data to demo defaults?')) {
                resetDemoData();
              }
            }}
            className={`
              flex items-center gap-2 w-full px-3 py-2.5 rounded-xl text-sm
              text-slate-500 hover:text-amber-400 hover:bg-amber-500/10
              transition-all duration-200 border border-transparent hover:border-amber-500/20 mb-2
              ${collapsed ? 'justify-center' : ''}
            `}
          >
            <RotateCcw size={16} />
            {!collapsed && <span>Reset Demo</span>}
          </button>

          {/* User Profile */}
          <div className={`flex items-center gap-3 p-2.5 mb-2 rounded-xl bg-slate-800/40 border border-slate-700/30 ${collapsed ? 'justify-center' : ''}`}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shrink-0">
              <span className="text-xs font-bold text-white">{user?.name?.charAt(0) || 'A'}</span>
            </div>
            {!collapsed && (
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs font-semibold text-white truncate">{user?.name}</span>
                <span className="text-[10px] text-slate-500 capitalize">{user?.role}</span>
              </div>
            )}
          </div>

          {/* Logout Button */}
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to log out?')) {
                logout();
              }
            }}
            className={`
              flex items-center gap-2 w-full px-3 py-2.5 rounded-xl text-sm font-medium
              text-slate-500 hover:text-red-400 hover:bg-red-500/10
              transition-all duration-200 border border-transparent hover:border-red-500/20
              ${collapsed ? 'justify-center' : ''}
            `}
            title="Logout"
          >
            <LogOut size={16} className={collapsed ? '' : 'text-red-400/70'} />
            {!collapsed && <span className="text-red-400/90">Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
