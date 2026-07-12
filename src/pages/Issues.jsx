import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Modal, Empty } from '../components/UI.jsx';
import { ISSUE_STATUSES, PRIORITIES, CATEGORIES, issueStatusColor, priorityColor, assetStatusColor, fmtDate, fmtDateTime, todayISO } from '../utils/helpers.js';

function IssueDetail({ issue, onClose }) {
  const { assets, technicians, updateIssue, setIssueStatus, markAssetOutOfService, role, currentTechnicianId, showToast, history } = useApp();
  const asset = assets.find(a => a.id === issue.assetId);
  const tech = technicians.find(t => t.id === issue.assignedTechnicianId);
  const isAdmin = role === 'Administrator';
  const isTech = role === 'Technician';
  const canEdit = isAdmin || (isTech && issue.assignedTechnicianId === currentTechnicianId);
  const isClosed = issue.status === 'Closed';

  const [form, setForm] = useState({
    maintenanceNotes: issue.maintenanceNotes || '',
    partsReplaced: issue.partsReplaced || '',
    cost: issue.cost || 0,
    resolutionDate: issue.resolutionDate || '',
    assignedTechnicianId: issue.assignedTechnicianId || '',
  });

  const [error, setError] = useState('');

  const relatedHistory = useMemo(() =>
    history.filter(h => h.relatedIssueId === issue.id || (h.assetId === issue.assetId && Math.abs(new Date(h.timestamp) - new Date(issue.createdAt)) < 1000 * 60 * 60 * 24 * 30))
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, 15),
  [history, issue]);

  const save = () => {
    setError('');
    if (form.cost < 0) return setError('Cost cannot be negative.');
    const actor = isTech ? 'Technician' : 'Admin';
    const err = updateIssue(issue.id, {
      ...form,
      cost: Number(form.cost) || 0,
      ...(isClosed ? { _forceReopen: true } : {}),
    }, actor);
    if (err) { setError(err); return; }
    showToast('Issue updated.', 'success');
  };

  const doStatus = (next) => {
    setError('');
    // save form first
    const actor = isTech ? 'Technician' : 'Admin';
    if (next === 'Resolved') {
      if (!form.maintenanceNotes.trim()) return setError('Maintenance notes are required before resolving.');
      const resDate = form.resolutionDate || todayISO();
      if (asset?.nextServiceDate && asset.nextServiceDate < resDate) return setError('Next service date is before the resolution date. Update the asset first.');
      updateIssue(issue.id, { ...form, cost: Number(form.cost) || 0, resolutionDate: resDate }, actor);
    } else {
      updateIssue(issue.id, { ...form, cost: Number(form.cost) || 0 }, actor);
    }
    const err = setIssueStatus(issue.id, next, actor);
    if (err) { setError(err); return; }
    showToast(`Status → ${next}`, 'success');
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-mono text-sm text-slate-500">{issue.issueNumber}</span>
          <span className={`badge ${priorityColor(issue.priority)}`}>{issue.priority}</span>
          <span className={`badge ${issueStatusColor(issue.status)}`}>{issue.status}</span>
          {issue.aiSuggested && <span className="chip bg-indigo-100 text-indigo-800">🤖 AI Triaged{issue.userEdited && ' · edited'}</span>}
        </div>
        <div className="text-xs text-slate-500">Created {fmtDateTime(issue.createdAt)}</div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-800">{issue.title}</h2>
        <p className="text-slate-600 mt-1 text-sm">{issue.description}</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3 text-sm">
        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
          <div className="label">Asset</div>
          <div className="font-medium text-slate-800">{asset?.name}</div>
          <div className="text-xs text-slate-500">{asset?.code} · {asset?.location}</div>
          <div className="mt-1"><span className={`badge ${assetStatusColor(asset?.status)}`}>{asset?.status}</span></div>
        </div>
        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
          <div className="label">Reporter</div>
          <div className="text-slate-800 font-medium">{issue.reporterName || '—'}</div>
          <div className="text-xs text-slate-500">{issue.reporterContact || 'no contact provided'}</div>
        </div>
      </div>

      {isClosed && (
        <div className="p-3 rounded-lg bg-slate-100 border border-slate-300 text-sm text-slate-700">
          🔒 This issue is <b>Closed</b> and read-only. Reopen it to make changes.
          {isAdmin && (
            <button className="btn-secondary ml-2 text-xs" onClick={() => doStatus('Reopened')}>Reopen</button>
          )}
        </div>
      )}

      {canEdit && !isClosed && (
        <div className="space-y-3">
          <h3 className="font-semibold text-slate-800">Maintenance Log</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {isAdmin && (
              <div className="sm:col-span-2">
                <label className="label">Assigned Technician</label>
                <select className="select" value={form.assignedTechnicianId} onChange={e => setForm({ ...form, assignedTechnicianId: e.target.value })}>
                  <option value="">— Unassigned —</option>
                  {technicians.map(t => <option key={t.id} value={t.id}>{t.name} · {t.specialty}</option>)}
                </select>
              </div>
            )}
            <div className="sm:col-span-2">
              <label className="label">Maintenance Notes (required to resolve)</label>
              <textarea className="textarea" value={form.maintenanceNotes} onChange={e => setForm({ ...form, maintenanceNotes: e.target.value })} placeholder="Describe diagnosis, actions taken, findings…" />
            </div>
            <div>
              <label className="label">Parts Replaced</label>
              <input className="input" value={form.partsReplaced} onChange={e => setForm({ ...form, partsReplaced: e.target.value })} placeholder="e.g. Contactor coil, air filter" />
            </div>
            <div>
              <label className="label">Cost (USD)</label>
              <input type="number" min="0" step="0.01" className="input" value={form.cost} onChange={e => setForm({ ...form, cost: e.target.value })} />
            </div>
            <div>
              <label className="label">Resolution Date</label>
              <input type="date" className="input" value={form.resolutionDate || ''} onChange={e => setForm({ ...form, resolutionDate: e.target.value })} />
            </div>
          </div>

          {error && <div className="text-sm text-rose-600">{error}</div>}

          <div className="flex flex-wrap gap-2">
            <button className="btn-secondary" onClick={save}>💾 Save</button>
            {issue.status === 'Reported' && isAdmin && <button className="btn-secondary" onClick={() => doStatus('Assigned')}>Assign</button>}
            {['Reported','Assigned'].includes(issue.status) && <button className="btn-primary" onClick={() => doStatus('Inspection Started')}>Start Inspection</button>}
            {['Inspection Started'].includes(issue.status) && <button className="btn-primary" onClick={() => doStatus('Maintenance In Progress')}>Begin Maintenance</button>}
            {['Maintenance In Progress'].includes(issue.status) && <button className="btn-secondary" onClick={() => doStatus('Waiting for Parts')}>Waiting for Parts</button>}
            {['Waiting for Parts'].includes(issue.status) && <button className="btn-primary" onClick={() => doStatus('Maintenance In Progress')}>Resume Maintenance</button>}
            {['Maintenance In Progress','Inspection Started','Waiting for Parts'].includes(issue.status) && <button className="btn-success" onClick={() => doStatus('Resolved')}>Mark Resolved</button>}
            {issue.status === 'Resolved' && isAdmin && <button className="btn-secondary" onClick={() => doStatus('Closed')}>Close Issue</button>}
            {issue.priority === 'Critical' && asset?.status !== 'Out of Service' && isAdmin && (
              <button className="btn-danger" onClick={() => { markAssetOutOfService(asset.id, `Critical issue ${issue.issueNumber}`); showToast('Asset set Out of Service.', 'success'); }}>
                🚫 Set Asset Out of Service
              </button>
            )}
          </div>
        </div>
      )}

      {!canEdit && !isClosed && isTech && (
        <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-800">
          This issue is assigned to <b>{tech?.name || 'another technician'}</b>. You can view but not edit it.
        </div>
      )}

      <div>
        <h3 className="font-semibold text-slate-800 mb-2">History Timeline</h3>
        <div className="space-y-2 border-l-2 border-indigo-100 pl-4">
          {relatedHistory.length === 0 && <div className="text-sm text-slate-500">No history yet.</div>}
          {relatedHistory.map(h => (
            <div key={h.id} className="relative">
              <div className="absolute -left-[21px] top-1.5 w-3 h-3 rounded-full bg-indigo-500 border-2 border-white" />
              <div className="text-sm text-slate-700">{h.action}</div>
              <div className="text-xs text-slate-500">{h.actor} · {fmtDateTime(h.timestamp)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Issues() {
  const { issues, assets, technicians, role, currentTechnicianId, route, setRoute } = useApp();
  const [search, setSearch] = useState('');
  const [statusF, setStatusF] = useState('All');
  const [prioF, setPrioF] = useState('All');
  const [catF, setCatF] = useState('All');

  const openIssueId = route.startsWith('#/issues/') ? route.slice('#/issues/'.length) : null;
  const openIssue = openIssueId ? issues.find(i => i.id === openIssueId) : null;

  const scoped = useMemo(() => {
    if (role === 'Technician') return issues.filter(i => i.assignedTechnicianId === currentTechnicianId);
    return issues;
  }, [issues, role, currentTechnicianId]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return scoped.filter(i => {
      if (statusF !== 'All' && i.status !== statusF) return false;
      if (prioF !== 'All' && i.priority !== prioF) return false;
      if (catF !== 'All' && i.category !== catF) return false;
      if (q) {
        const asset = assets.find(a => a.id === i.assetId);
        const hay = `${i.title} ${i.description} ${i.issueNumber} ${asset?.name || ''} ${asset?.code || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [scoped, search, statusF, prioF, catF, assets]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          {role === 'Technician' ? 'My Assigned Issues' : 'Issue Tracker'}
        </h1>
        <p className="text-slate-500 text-sm">
          {role === 'Technician' ? 'You can only edit issues assigned to you.' : 'Manage triage, assignment, and resolution of all reported issues.'}
        </p>
      </div>

      <div className="card p-4 grid md:grid-cols-5 gap-3">
        <input className="input md:col-span-2" placeholder="Search title, description, issue #, asset…" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="select" value={statusF} onChange={e => setStatusF(e.target.value)}>
          <option>All</option>{ISSUE_STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="select" value={prioF} onChange={e => setPrioF(e.target.value)}>
          <option>All</option>{PRIORITIES.map(p => <option key={p}>{p}</option>)}
        </select>
        <select className="select" value={catF} onChange={e => setCatF(e.target.value)}>
          <option>All</option>{CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="card"><Empty title="No issues found" hint="Try clearing filters or check the Public page to submit one." icon="🎯" /></div>
      ) : (
        <div className="grid gap-3">
          {filtered.map(i => {
            const asset = assets.find(a => a.id === i.assetId);
            const tech = technicians.find(t => t.id === i.assignedTechnicianId);
            return (
              <button key={i.id} onClick={() => { const r = `#/issues/${i.id}`; window.location.hash = r; setRoute(r); }}
                className="card p-4 text-left hover:border-indigo-300 hover:shadow-md transition">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs text-slate-500">{i.issueNumber}</span>
                      <span className={`badge ${priorityColor(i.priority)}`}>{i.priority}</span>
                      <span className={`badge ${issueStatusColor(i.status)}`}>{i.status}</span>
                      {i.aiSuggested && <span className="chip bg-indigo-100 text-indigo-800">🤖 AI</span>}
                    </div>
                    <div className="font-semibold text-slate-800 mt-1.5 truncate">{i.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5 truncate">
                      {asset?.name || 'Unknown asset'} · {asset?.location} · {i.category}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs text-slate-500">Assigned to</div>
                    <div className="text-sm font-medium text-slate-700">{tech?.name || '—'}</div>
                    <div className="text-xs text-slate-400 mt-1">{fmtDate(i.createdAt)}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <Modal open={!!openIssue} onClose={() => { window.location.hash = '#/issues'; setRoute('#/issues'); }} title={openIssue ? `Issue ${openIssue.issueNumber}` : ''} size="xl">
        {openIssue && <IssueDetail issue={openIssue} onClose={() => { window.location.hash = '#/issues'; setRoute('#/issues'); }} />}
      </Modal>
    </div>
  );
}
