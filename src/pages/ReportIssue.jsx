import React, { useState } from 'react';
import AITriage from './AITriage.jsx';
import { CATEGORIES, PRIORITIES, priorityColor } from '../utils/helpers.js';

export default function ReportIssue({ asset, onSubmit, onCancel }) {
  const [mode, setMode] = useState('ai'); // 'ai' | 'manual'
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'General',
    priority: 'Medium',
    reporterName: '',
    reporterContact: '',
    aiSuggested: false,
    userEdited: false,
  });
  const [error, setError] = useState('');

  const handleAI = (r) => {
    setForm(f => ({ ...f, ...r }));
    setMode('manual');
  };

  const submit = () => {
    if (!form.title.trim()) return setError('A title is required.');
    if (!form.description.trim()) return setError('A description is required.');
    if (!form.reporterName.trim()) return setError('Please provide your name.');
    setError('');
    onSubmit(form);
  };

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm">
        Reporting an issue for: <span className="font-semibold text-slate-800">{asset.name}</span>
        <span className="text-slate-500"> · {asset.code} · {asset.location}</span>
      </div>

      <div className="flex gap-1 bg-slate-100 rounded-lg p-1 w-fit">
        <button onClick={() => setMode('ai')} className={`px-3 py-1.5 rounded-md text-sm font-medium ${mode === 'ai' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'}`}>🤖 AI-Assisted</button>
        <button onClick={() => setMode('manual')} className={`px-3 py-1.5 rounded-md text-sm font-medium ${mode === 'manual' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'}`}>✍️ Manual</button>
      </div>

      {mode === 'ai' && <AITriage onResult={handleAI} />}

      {mode === 'manual' && (
        <div className="space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="label">Title *</label>
              <input className="input" value={form.title} onChange={e => setForm({ ...form, title: e.target.value, userEdited: form.aiSuggested ? true : false })} />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Description *</label>
              <textarea className="textarea" value={form.description} onChange={e => setForm({ ...form, description: e.target.value, userEdited: form.aiSuggested ? true : false })} />
            </div>
            <div>
              <label className="label">Category</label>
              <select className="select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value, userEdited: form.aiSuggested ? true : false })}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Priority</label>
              <select className="select" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value, userEdited: form.aiSuggested ? true : false })}>
                {PRIORITIES.map(p => <option key={p}>{p}</option>)}
              </select>
              <div className="mt-1"><span className={`badge ${priorityColor(form.priority)}`}>{form.priority}</span></div>
            </div>
            <div>
              <label className="label">Your Name *</label>
              <input className="input" value={form.reporterName} onChange={e => setForm({ ...form, reporterName: e.target.value })} />
            </div>
            <div>
              <label className="label">Contact (email or phone)</label>
              <input className="input" value={form.reporterContact} onChange={e => setForm({ ...form, reporterContact: e.target.value })} placeholder="optional" />
            </div>
          </div>
          {form.aiSuggested && (
            <div className="text-xs text-slate-500">
              🤖 Fields prefilled by AI triage.{form.userEdited && ' (modified by you)'}
            </div>
          )}
          {error && <div className="text-sm text-rose-600">{error}</div>}
          <div className="flex justify-end gap-2 pt-2">
            <button className="btn-secondary" onClick={onCancel}>Cancel</button>
            <button className="btn-success" onClick={submit}>Submit Issue</button>
          </div>
        </div>
      )}
    </div>
  );
}
