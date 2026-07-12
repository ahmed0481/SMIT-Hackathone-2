import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { assetStatusColor, fmtDate, fmtDateTime } from '../utils/helpers.js';
import { Modal } from '../components/UI.jsx';
import ReportIssue from './ReportIssue.jsx';

export default function Public({ code }) {
  const { assets, history, addIssue, orgName, showToast } = useApp();
  const [showReport, setShowReport] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  const asset = useMemo(() => assets.find(a => a.code.toLowerCase() === (code || '').toLowerCase()), [assets, code]);

  if (!code) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center px-4">
        <div className="card p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">📱</div>
          <h1 className="text-xl font-bold text-slate-800">Public Portal</h1>
          <p className="text-slate-500 text-sm mt-2">Welcome! Normally, you would reach this page by scanning a QR code on a physical asset.</p>
          <p className="text-slate-500 text-sm mt-2">Since you're exploring the demo, click below to simulate a scan.</p>
          <a href="#/public/AST-AC-003" className="btn-primary mt-6 inline-flex justify-center w-full">Simulate QR Scan</a>
        </div>
      </div>
    );
  }

  if (!asset) {
    return (
      <div className="min-h-screen bg-slate-50 grid place-items-center px-4">
        <div className="card p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-3">❓</div>
          <h1 className="text-xl font-bold text-slate-800">Asset Not Found</h1>
          <p className="text-slate-500 text-sm mt-2">The asset code <span className="font-mono text-slate-700">"{code}"</span> is not registered in {orgName}.</p>
          <p className="text-slate-500 text-sm mt-1">Please double-check the QR label or contact facilities.</p>
          <a href="#/dashboard" className="btn-secondary mt-4 inline-flex">← Back</a>
        </div>
      </div>
    );
  }

  const publicHistory = history
    .filter(h => h.assetId === asset.id && h.actor !== 'Admin' && !h.action.toLowerCase().includes('cost') && !h.action.toLowerCase().includes('notes'))
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 8);

  const isRetired = asset.status === 'Retired';

  const handleSubmit = (data) => {
    const created = addIssue({
      ...data,
      assetId: asset.id,
    });
    setShowReport(false);
    setSubmitted(created);
    showToast(`Issue ${created.issueNumber} submitted. Thank you!`, 'success');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-50">
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        <div className="text-center py-2">
          <div className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">{orgName}</div>
          <div className="text-xs text-slate-400">Public Asset Information</div>
        </div>

        {isRetired && (
          <div className="rounded-xl bg-slate-800 text-white p-4 flex items-center gap-3 shadow-lg">
            <div className="text-3xl">🚫</div>
            <div>
              <div className="font-bold uppercase tracking-wider text-sm">Retired Asset</div>
              <div className="text-slate-300 text-xs">This asset is no longer in active service. Please do not report issues.</div>
            </div>
          </div>
        )}

        <div className="card p-6">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">{asset.name}</h1>
              <div className="text-sm text-slate-500 mt-1">
                <span className="font-mono bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5">{asset.code}</span>
                <span className="mx-2">·</span>
                {asset.category}
              </div>
            </div>
            <span className={`badge ${assetStatusColor(asset.status)} text-sm px-3 py-1`}>{asset.status}</span>
          </div>

          <div className="mt-5 grid sm:grid-cols-2 gap-3 text-sm">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="label">Location</div>
              <div className="text-slate-800 font-medium">{asset.location}</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="label">Current Condition</div>
              <div className="text-slate-800 font-medium">{asset.currentCondition}</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="label">Last Serviced</div>
              <div className="text-slate-800 font-medium">{fmtDate(asset.lastServiceDate)}</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="label">Next Service</div>
              <div className="text-slate-800 font-medium">{fmtDate(asset.nextServiceDate)}</div>
            </div>
          </div>

          {!isRetired && (
            <button
              onClick={() => setShowReport(true)}
              className="mt-6 w-full btn-primary justify-center text-base py-3"
            >
              📢 Report an Issue
            </button>
          )}
        </div>

        <div className="card p-6">
          <h2 className="font-semibold text-slate-800 mb-3">Recent Activity</h2>
          {publicHistory.length === 0 ? (
            <div className="text-sm text-slate-500 py-4 text-center">No recent public activity.</div>
          ) : (
            <div className="space-y-3">
              {publicHistory.map(h => (
                <div key={h.id} className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 shrink-0" />
                  <div className="flex-1">
                    <div className="text-sm text-slate-700">{h.action}</div>
                    <div className="text-xs text-slate-500">{fmtDateTime(h.timestamp)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="text-center text-[11px] text-slate-400 pt-2">
          Powered by MaintainIQ · No personal data is required to view this page.
        </div>
      </div>

      <Modal open={showReport} onClose={() => setShowReport(false)} title="Report an Issue" size="lg">
        <ReportIssue asset={asset} onSubmit={handleSubmit} onCancel={() => setShowReport(false)} />
      </Modal>

      <Modal open={!!submitted} onClose={() => setSubmitted(null)} title="Issue Submitted" size="sm">
        {submitted && (
          <div className="text-center py-4">
            <div className="text-5xl mb-3">✅</div>
            <div className="font-semibold text-slate-800">Thank you!</div>
            <div className="text-slate-500 text-sm mt-1">Your report has been logged as</div>
            <div className="font-mono text-lg text-indigo-700 mt-1">{submitted.issueNumber}</div>
            <div className="text-slate-500 text-xs mt-2">Our team will review it shortly.</div>
            <button className="btn-primary mt-4" onClick={() => setSubmitted(null)}>Close</button>
          </div>
        )}
      </Modal>
    </div>
  );
}
