import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Stat } from '../components/UI.jsx';
import { assetStatusColor, issueStatusColor, priorityColor, fmtDate, fmtDateTime } from '../utils/helpers.js';

export default function Dashboard() {
  const { assets, issues, history, technicians, role, currentTechnicianId, setRoute } = useApp();
  const goto = (r) => { window.location.hash = r; setRoute(r); };

  const scopedIssues = useMemo(() => {
    if (role === 'Technician') return issues.filter(i => i.assetsTechnicianId === currentTechnicianId || i.assignedTechnicianId === currentTechnicianId);
    return issues;
  }, [issues, role, currentTechnicianId]);

  const openIssues = scopedIssues.filter(i => !['Closed', 'Resolved'].includes(i.status));
  const criticalIssues = scopedIssues.filter(i => i.priority === 'Critical' && !['Closed', 'Resolved'].includes(i.status));
  const operationalAssets = assets.filter(a => a.status === 'Operational');
  const downAssets = assets.filter(a => ['Out of Service', 'Under Maintenance', 'Under Inspection'].includes(a.status));
  const upcomingService = assets
    .filter(a => a.status !== 'Retired' && a.nextServiceDate)
    .filter(a => {
      const days = (new Date(a.nextServiceDate) - new Date()) / (1000 * 60 * 60 * 24);
      return days <= 30;
    })
    .sort((a, b) => new Date(a.nextServiceDate) - new Date(b.nextServiceDate));

  const recentHistory = [...history].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 8);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            {role === 'Technician' ? 'Technician Workspace' : 'Operations Dashboard'}
          </h1>
          <p className="text-slate-500 text-sm">Live overview of assets, issues, and maintenance activity.</p>
        </div>
        <div className="flex gap-2">
          {role === 'Administrator' && <button className="btn-secondary" onClick={() => goto('#/assets')}>Manage Assets</button>}
          <button className="btn-primary" onClick={() => goto('#/issues')}>View Issues</button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <Stat label="Total Assets" value={assets.length} sub={`${operationalAssets.length} operational`} tone="indigo" />
        <Stat label="Open Issues" value={openIssues.length} sub={`${scopedIssues.length} total`} tone="amber" />
        <Stat label="Critical" value={criticalIssues.length} sub="requires attention" tone="rose" />
        <Stat label="In Maintenance" value={downAssets.length} sub="under work" tone="sky" />
        <Stat label="Technicians" value={technicians.length} sub="on staff" tone="emerald" />
        <Stat label="Upcoming Service" value={upcomingService.length} sub="≤ 30 days" tone="slate" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-slate-800">Priority Issues</h2>
            <button onClick={() => goto('#/issues')} className="text-xs text-indigo-600 hover:underline">See all →</button>
          </div>
          <div className="space-y-2">
            {openIssues.length === 0 ? (
              <div className="text-sm text-slate-500 py-6 text-center">No open issues. All systems nominal.</div>
            ) : (
              openIssues
                .sort((a, b) => (['Critical','High','Medium','Low'].indexOf(a.priority) - ['Critical','High','Medium','Low'].indexOf(b.priority)))
                .slice(0, 6)
                .map(i => {
                  const asset = assets.find(a => a.id === i.assetId);
                  return (
                    <button key={i.id} onClick={() => { window.location.hash = `#/issues/${i.id}`; setRoute(`#/issues/${i.id}`); }}
                      className="w-full flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 text-left transition">
                      <span className={`badge ${priorityColor(i.priority)} shrink-0`}>{i.priority}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-slate-800 truncate">{i.title}</div>
                        <div className="text-xs text-slate-500 truncate">{asset?.name || 'Unknown asset'} · {asset?.location}</div>
                      </div>
                      <span className={`badge ${issueStatusColor(i.status)} shrink-0 hidden sm:inline-flex`}>{i.status}</span>
                    </button>
                  );
                })
            )}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-slate-800 mb-3">Upcoming Service (30d)</h2>
          <div className="space-y-2">
            {upcomingService.length === 0 && <div className="text-sm text-slate-500 py-4 text-center">Nothing due soon.</div>}
            {upcomingService.slice(0, 6).map(a => (
              <div key={a.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50">
                <div className="min-w-0">
                  <div className="text-sm font-medium text-slate-800 truncate">{a.name}</div>
                  <div className="text-xs text-slate-500 truncate">{a.code} · {a.location}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs font-semibold text-indigo-700">{fmtDate(a.nextServiceDate)}</div>
                  <span className={`badge ${assetStatusColor(a.status)} text-[10px]`}>{a.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h2 className="font-semibold text-slate-800 mb-3">Recent Activity</h2>
        <div className="space-y-3">
          {recentHistory.length === 0 && <div className="text-sm text-slate-500">No activity yet.</div>}
          {recentHistory.map(h => {
            const asset = assets.find(a => a.id === h.assetId);
            return (
              <div key={h.id} className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 shrink-0" />
                <div className="flex-1">
                  <div className="text-sm text-slate-800">{h.action}</div>
                  <div className="text-xs text-slate-500">{asset?.name || 'Unknown'} · <span className="font-medium">{h.actor}</span> · {fmtDateTime(h.timestamp)}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
