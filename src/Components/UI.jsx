import React, { useEffect } from 'react';

export function Modal({ open, onClose, title, children, size = 'md' }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  const sizeCls = { sm: 'max-w-md', md: 'max-w-2xl', lg: 'max-w-4xl', xl: 'max-w-6xl' }[size] || 'max-w-2xl';
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative bg-white rounded-2xl shadow-2xl w-full ${sizeCls} max-h-[90vh] overflow-hidden flex flex-col`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 text-2xl leading-none">×</button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

export function Stat({ label, value, sub, tone = 'slate' }) {
  const toneCls = {
    slate: 'from-slate-50 to-white text-slate-800',
    indigo: 'from-indigo-50 to-white text-indigo-800',
    emerald: 'from-emerald-50 to-white text-emerald-800',
    amber: 'from-amber-50 to-white text-amber-800',
    rose: 'from-rose-50 to-white text-rose-800',
    sky: 'from-sky-50 to-white text-sky-800',
  }[tone];
  return (
    <div className={`card p-4 bg-gradient-to-br ${toneCls}`}>
      <div className="text-xs font-semibold uppercase tracking-wide opacity-70">{label}</div>
      <div className="text-3xl font-bold mt-1">{value}</div>
      {sub && <div className="text-xs mt-1 opacity-70">{sub}</div>}
    </div>
  );
}

export function Empty({ title, hint, icon = '📭' }) {
  return (
    <div className="text-center py-16 px-6">
      <div className="text-5xl mb-3">{icon}</div>
      <div className="text-slate-800 font-semibold">{title}</div>
      {hint && <div className="text-slate-500 text-sm mt-1">{hint}</div>}
    </div>
  );
}

export function Toast({ toast }) {
  if (!toast) return null;
  const tone = { success: 'bg-emerald-600', error: 'bg-rose-600', info: 'bg-slate-800' }[toast.kind] || 'bg-slate-800';
  return (
    <div className={`fixed bottom-6 right-6 z-[60] ${tone} text-white px-4 py-3 rounded-lg shadow-lg text-sm font-medium max-w-sm`}>{toast.msg}</div>
  );
}
