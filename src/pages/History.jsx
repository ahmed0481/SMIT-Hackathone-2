import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { fmtDateTime } from '../utils/helpers.js';

export default function History() {
  const { history, assets } = useApp();
  const [search, setSearch] = useState('');
  const [actorF, setActorF] = useState('All');
  const [assetF, setAssetF] = useState('All');

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...history]
      .filter(h => {
        if (actorF !== 'All' && h.actor !== actorF) return false;
        if (assetF !== 'All' && h.assetId !== assetF) return false;
        if (q) {
          const a = assets.find(x => x.id === h.assetId);
          const hay = `${h.action} ${h.actor} ${a?.name || ''} ${a?.code || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }, [history, search, actorF, assetF, assets]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Immutable Activity Log</h1>
        <p className="text-slate-500 text-sm">Every state change is recorded here and cannot be deleted.</p>
      </div>

      <div className="card p-4 grid md:grid-cols-4 gap-3">
        <input className="input md:col-span-2" placeholder="Search actions, actors, assets…" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="select" value={actorF} onChange={e => setActorF(e.target.value)}>
          <option>All</option><option>Admin</option><option>Technician</option><option>Public</option>
        </select>
        <select className="select" value={assetF} onChange={e => setAssetF(e.target.value)}>
          <option value="All">All Assets</option>
          {assets.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>
      </div>

      <div className="card p-5">
        <div className="space-y-3 border-l-2 border-indigo-100 pl-4">
          {rows.length === 0 && <div className="text-sm text-slate-500 py-4">No entries.</div>}
          {rows.map(h => {
            const a = assets.find(x => x.id === h.assetId);
            const actorTone = h.actor === 'Admin' ? 'bg-indigo-500' : h.actor === 'Technician' ? 'bg-sky-500' : 'bg-emerald-500';
            return (
              <div key={h.id} className="relative">
                <div className={`absolute -left-[21px] top-1.5 w-3 h-3 rounded-full ${actorTone} border-2 border-white`} />
                <div className="text-sm text-slate-800">{h.action}</div>
                <div className="text-xs text-slate-500">
                  <span className="font-medium">{a?.name || 'Unknown asset'}</span> · {h.actor} · {fmtDateTime(h.timestamp)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
