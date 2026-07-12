import React from 'react';
import { useApp } from '../context/AppContext.jsx';

export default function Top() {
  const { user, role, resetDemo, technicians, currentTechnicianId, setCurrentTechnicianId, route, setRoute, orgName, logout } = useApp();

  const goto = (r) => { window.location.hash = r; setRoute(r); };

  const isPublicRoute = route.startsWith('#/public/');

  const navItems = [
    { r: '#/dashboard', l: 'Dashboard', roles: ['Administrator', 'Technician'] },
    { r: '#/assets', l: 'Assets', roles: ['Administrator'] },
    { r: '#/issues', l: 'Issues', roles: ['Administrator', 'Technician'] },
    { r: '#/history', l: 'History', roles: ['Administrator'] },
  ].filter(x => x.roles.includes(role));

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3 justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => goto('#/dashboard')}>
          <img src="/logo.png" alt="MaintainIQ" className="w-9 h-9 rounded-lg shadow object-cover" />
          <div>
            <div className="font-bold text-slate-800 leading-tight">MaintainIQ</div>
            <div className="text-[11px] text-slate-500 leading-tight">{orgName}</div>
          </div>
        </div>

        {!isPublicRoute && (
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 rounded-lg p-1">
            {navItems.map(x => (
              <button key={x.r} onClick={() => goto(x.r)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium ${route.startsWith(x.r) ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
                {x.l}
              </button>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-4 flex-wrap">
          {user && (
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-medium text-slate-800 leading-tight">{user.name}</div>
                <div className="text-[10px] text-slate-500 leading-tight">{role}</div>
              </div>
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm">
                {user.name?.charAt(0) || 'U'}
              </div>
              <button onClick={logout} className="text-xs font-medium text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-md transition">
                Logout
              </button>
            </div>
          )}
          {role === 'Technician' && (
            <select
              className="select text-sm py-1"
              value={currentTechnicianId || ''}
              onChange={e => setCurrentTechnicianId(e.target.value)}
            >
              {technicians.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          )}
          <button className="btn-secondary text-xs" onClick={resetDemo} title="Reset all data to demo seed">
            ↺ Reset Demo
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {!isPublicRoute && (
        <div className="md:hidden max-w-7xl mx-auto px-4 pb-3 flex gap-1 overflow-x-auto">
          {navItems.map(x => (
            <button key={x.r} onClick={() => goto(x.r)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium whitespace-nowrap ${route.startsWith(x.r) ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
              {x.l}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
