import React, { useState } from 'react';
import { CATEGORIES, PRIORITIES, runAITriage, priorityColor } from '../utils/helpers.js';

export default function AITriage({ onResult }) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [edited, setEdited] = useState(false);

  const run = async () => {
    if (!text.trim()) return;
    setLoading(true); setError(null); setResult(null); setEdited(false);
    try {
      const r = await runAITriage(text);
      setResult(r);
    } catch (e) {
      setError('AI is currently unavailable. You can fill the form manually below.');
      setResult({ title: text.slice(0, 60), category: 'General', priority: 'Medium', causes: [], checks: [], hazard: false });
    } finally { setLoading(false); }
  };

  const patch = (k, v) => { setResult(r => ({ ...r, [k]: v })); setEdited(true); };

  const accept = () => {
    onResult({
      title: result.title,
      category: result.category,
      priority: result.priority,
      description: text,
      aiSuggested: !error, // if fallback, no AI
      userEdited: edited,
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="label">Describe the problem in your own words</label>
        <textarea
          className="textarea min-h-[110px]"
          placeholder='e.g. "The AC is leaking water, making unusual noise, and cooling is weak."'
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <div className="flex justify-between items-center mt-2">
          <div className="text-xs text-slate-500">Our AI will suggest a title, category, priority, causes and safe first checks.</div>
          <button className="btn-primary" onClick={run} disabled={!text.trim() || loading}>
            {loading ? 'Analyzing…' : '🤖 Run AI Triage'}
          </button>
        </div>
      </div>

      {loading && (
        <div className="card p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm text-indigo-700 font-medium">
            <span className="inline-block w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
            AI is analyzing the issue…
          </div>
          <div className="space-y-2">
            <div className="skeleton h-4 w-3/4" />
            <div className="skeleton h-4 w-2/3" />
            <div className="skeleton h-16 w-full" />
            <div className="skeleton h-16 w-full" />
          </div>
        </div>
      )}

      {error && !loading && (
        <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-sm">{error}</div>
      )}

      {result && !loading && (
        <div className="card p-5 space-y-4 border-l-4 border-indigo-500">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">🤖</span>
              <span className="font-semibold text-slate-800">AI Suggestions</span>
              {edited && <span className="chip bg-amber-100 text-amber-800">User edited</span>}
              {result.hazard && <span className="badge bg-rose-600 text-white animate-pulse">⚠️ Hazard detected</span>}
            </div>
            <div className="text-xs text-slate-500">Review and edit before submitting.</div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="label">Suggested Title</label>
              <input className="input" value={result.title} onChange={e => patch('title', e.target.value)} />
            </div>
            <div>
              <label className="label">Priority</label>
              <select className="select" value={result.priority} onChange={e => patch('priority', e.target.value)}>
                {PRIORITIES.map(p => <option key={p}>{p}</option>)}
              </select>
              <div className="mt-1"><span className={`badge ${priorityColor(result.priority)}`}>{result.priority}</span></div>
            </div>
            <div>
              <label className="label">Category</label>
              <select className="select" value={result.category} onChange={e => patch('category', e.target.value)}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          {result.causes?.length > 0 && (
            <div>
              <div className="label">Possible Causes</div>
              <ul className="list-disc list-inside space-y-1 text-sm text-slate-700 bg-slate-50 rounded-lg p-3 border border-slate-200">
                {result.causes.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
          )}

          {result.checks?.length > 0 && (
            <div>
              <div className="label flex items-center gap-2">
                Safe Initial Diagnostic Checks
                {result.hazard && <span className="text-rose-600 font-bold normal-case">— SAFETY WARNING</span>}
              </div>
              <ol className={`list-decimal list-inside space-y-1 text-sm rounded-lg p-3 border ${result.hazard ? 'bg-rose-50 border-rose-300 text-rose-900' : 'bg-emerald-50 border-emerald-200 text-emerald-900'}`}>
                {result.checks.map((c, i) => <li key={i}>{c}</li>)}
              </ol>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button className="btn-secondary" onClick={() => { setResult(null); }}>Discard</button>
            <button className="btn-success" onClick={accept}>Use Suggestions →</button>
          </div>
        </div>
      )}
    </div>
  );
}
