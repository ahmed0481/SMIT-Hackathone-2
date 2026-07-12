import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Modal, Empty } from '../components/UI.jsx';
import { ASSET_STATUSES, CATEGORIES, assetStatusColor, fmtDate, publicUrlFor, qrImageUrl } from '../utils/helpers.js';

const CONDITIONS = ['Excellent', 'Good', 'Fair', 'Poor'];

function AssetForm({ initial, onSave, onCancel, existingCodes }) {
  const [form, setForm] = useState(initial || { code: '', name: '', category: 'IT/Electronics', location: '', currentCondition: 'Good', status: 'Operational', lastServiceDate: '', nextServiceDate: '' });
  const [err, setErr] = useState({});

  const validate = () => {
    const e = {};
    if (!form.code.trim()) e.code = 'Code is required';
    else if (existingCodes.map(c => c.toLowerCase()).includes(form.code.toLowerCase())) e.code = 'This code is already in use';
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.location.trim()) e.location = 'Location is required';
    if (form.lastServiceDate && form.nextServiceDate && form.nextServiceDate < form.lastServiceDate) e.nextServiceDate = 'Must be on/after last service date';
    setErr(e);
    return Object.keys(e).length === 0;
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Asset Code *</label>
          <input className="input" placeholder="AST-XXX-001" value={form.code} onChange={e => setForm({ ...form, code: e.target.value.toUpperCase() })} />
          {err.code && <div className="text-xs text-rose-600 mt-1">{err.code}</div>}
        </div>
        <div>
          <label className="label">Name *</label>
          <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          {err.name && <div className="text-xs text-rose-600 mt-1">{err.name}</div>}
        </div>
        <div>
          <label className="label">Category</label>
          <select className="select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Location *</label>
          <input className="input" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
          {err.location && <div className="text-xs text-rose-600 mt-1">{err.location}</div>}
        </div>
        <div>
          <label className="label">Current Condition</label>
          <select className="select" value={form.currentCondition} onChange={e => setForm({ ...form, currentCondition: e.target.value })}>
            {CONDITIONS.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Status</label>
          <select className="select" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            {ASSET_STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Last Service Date</label>
          <input type="date" className="input" value={form.lastServiceDate || ''} onChange={e => setForm({ ...form, lastServiceDate: e.target.value })} />
        </div>
        <div>
          <label className="label">Next Service Date</label>
          <input type="date" className="input" value={form.nextServiceDate || ''} onChange={e => setForm({ ...form, nextServiceDate: e.target.value })} />
          {err.nextServiceDate && <div className="text-xs text-rose-600 mt-1">{err.nextServiceDate}</div>}
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button className="btn-secondary" onClick={onCancel}>Cancel</button>
        <button className="btn-primary" onClick={() => { if (validate()) onSave(form); }}>Save Asset</button>
      </div>
    </div>
  );
}

function QRModal({ asset, orgName, onClose }) {
  const url = publicUrlFor(asset.code);
  const printLabel = () => {
    const w = window.open('', '_blank', 'width=500,height=700');
    w.document.write(`
      <html><head><title>Label — ${asset.code}</title>
      <style>
        body { font-family: system-ui; padding: 24px; }
        .label { border: 2px dashed #334155; border-radius: 12px; padding: 20px; max-width: 340px; margin: auto; text-align: center; }
        .org { font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.15em; }
        .name { font-size: 18px; font-weight: 700; margin: 8px 0 4px; color: #0f172a; }
        .code { font-family: monospace; background: #f1f5f9; padding: 4px 8px; border-radius: 6px; display: inline-block; font-size: 14px; }
        .loc { font-size: 12px; color: #475569; margin-top: 6px; }
        img { margin: 12px auto; display: block; }
        .instr { font-size: 12px; color: #4338ca; font-weight: 600; margin-top: 4px; }
      </style></head><body>
        <div class="label">
          <div class="org">${orgName}</div>
          <div class="name">${asset.name}</div>
          <div class="code">${asset.code}</div>
          <div class="loc">${asset.location}</div>
          <img src="${qrImageUrl(url, 220)}" width="220" height="220" alt="QR" />
          <div class="instr">Scan to report an issue</div>
        </div>
        <script>window.onload = () => setTimeout(() => window.print(), 500);</script>
      </body></html>
    `);
    w.document.close();
  };
  return (
    <Modal open onClose={onClose} title={`QR Label — ${asset.code}`} size="md">
      <div className="grid sm:grid-cols-2 gap-6 items-center">
        <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 text-center bg-slate-50">
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{orgName}</div>
          <div className="font-semibold text-slate-800 mt-1">{asset.name}</div>
          <div className="text-xs bg-white border border-slate-200 rounded px-2 py-0.5 inline-block mt-1 font-mono">{asset.code}</div>
          <div className="text-xs text-slate-500 mt-1">{asset.location}</div>
          <img src={qrImageUrl(url, 180)} alt="QR" className="mx-auto my-3" width={180} height={180} />
          <div className="text-xs font-semibold text-indigo-700">Scan to report an issue</div>
        </div>
        <div className="space-y-2">
          <div className="label">Public URL</div>
          <div className="text-xs bg-slate-100 border border-slate-200 rounded p-2 break-all font-mono">{url}</div>
          <div className="flex flex-col gap-2 pt-2">
            <button className="btn-primary" onClick={printLabel}>🖨️ Print / Download Label</button>
            <button className="btn-secondary" onClick={() => { navigator.clipboard.writeText(url); }}>📋 Copy Link</button>
            <a className="btn-secondary text-center" href={`#/public/${encodeURIComponent(asset.code)}`} onClick={onClose}>🔗 Open Public Page</a>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default function Assets() {
  const { assets, addAsset, updateAsset, deleteAsset, role, showToast, orgName } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [catFilter, setCatFilter] = useState('All');
  const [locFilter, setLocFilter] = useState('All');
  const [showCreate, setShowCreate] = useState(false);
  const [editAsset, setEditAsset] = useState(null);
  const [qrAsset, setQrAsset] = useState(null);

  const locations = useMemo(() => [...new Set(assets.map(a => a.location))].sort(), [assets]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return assets.filter(a => {
      if (statusFilter !== 'All' && a.status !== statusFilter) return false;
      if (catFilter !== 'All' && a.category !== catFilter) return false;
      if (locFilter !== 'All' && a.location !== locFilter) return false;
      if (q && !(a.name.toLowerCase().includes(q) || a.code.toLowerCase().includes(q) || a.location.toLowerCase().includes(q))) return false;
      return true;
    });
  }, [assets, search, statusFilter, catFilter, locFilter]);

  const isAdmin = role === 'Administrator';

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Asset Registry</h1>
          <p className="text-slate-500 text-sm">Manage physical assets, generate QR labels, and control lifecycle status.</p>
        </div>
        {isAdmin && <button className="btn-primary" onClick={() => setShowCreate(true)}>＋ Add Asset</button>}
      </div>

      <div className="card p-4 grid md:grid-cols-5 gap-3">
        <input className="input md:col-span-2" placeholder="Search by name, code, or location…" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option>All</option>{ASSET_STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="select" value={catFilter} onChange={e => setCatFilter(e.target.value)}>
          <option>All</option>{CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <select className="select" value={locFilter} onChange={e => setLocFilter(e.target.value)}>
          <option>All</option>{locations.map(l => <option key={l}>{l}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="card"><Empty title="No assets match" hint="Adjust your filters or add a new asset." icon="🏷️" /></div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold">Asset</th>
                  <th className="text-left px-4 py-3 font-semibold">Code</th>
                  <th className="text-left px-4 py-3 font-semibold">Category</th>
                  <th className="text-left px-4 py-3 font-semibold">Location</th>
                  <th className="text-left px-4 py-3 font-semibold">Status</th>
                  <th className="text-left px-4 py-3 font-semibold">Next Service</th>
                  <th className="text-right px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map(a => (
                  <tr key={a.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-800">{a.name}</td>
                    <td className="px-4 py-3 font-mono text-xs">{a.code}</td>
                    <td className="px-4 py-3">{a.category}</td>
                    <td className="px-4 py-3 text-slate-600">{a.location}</td>
                    <td className="px-4 py-3"><span className={`badge ${assetStatusColor(a.status)}`}>{a.status}</span></td>
                    <td className="px-4 py-3">{fmtDate(a.nextServiceDate)}</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button className="btn-ghost text-xs" onClick={() => setQrAsset(a)}>QR</button>
                      <a className="btn-ghost text-xs" href={`#/public/${encodeURIComponent(a.code)}`}>View</a>
                      {isAdmin && <button className="btn-ghost text-xs" onClick={() => setEditAsset(a)}>Edit</button>}
                      {isAdmin && <button className="btn-ghost text-xs text-rose-600" onClick={() => {
                        if (window.confirm(`Delete asset "${a.name}"? This removes issues and history.`)) { deleteAsset(a.id); showToast('Asset deleted.', 'success'); }
                      }}>Delete</button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Create Asset" size="lg">
        <AssetForm
          onCancel={() => setShowCreate(false)}
          existingCodes={assets.map(a => a.code)}
          onSave={(f) => {
            const err = addAsset(f);
            if (err) { showToast(err, 'error'); return; }
            showToast('Asset created.', 'success');
            setShowCreate(false);
          }}
        />
      </Modal>

      <Modal open={!!editAsset} onClose={() => setEditAsset(null)} title={`Edit — ${editAsset?.name || ''}`} size="lg">
        {editAsset && (
          <AssetForm
            initial={editAsset}
            onCancel={() => setEditAsset(null)}
            existingCodes={assets.filter(a => a.id !== editAsset.id).map(a => a.code)}
            onSave={(f) => {
              const err = updateAsset(editAsset.id, f);
              if (err) { showToast(err, 'error'); return; }
              showToast('Asset updated.', 'success');
              setEditAsset(null);
            }}
          />
        )}
      </Modal>

      {qrAsset && <QRModal asset={qrAsset} orgName={orgName} onClose={() => setQrAsset(null)} />}
    </div>
  );
}
