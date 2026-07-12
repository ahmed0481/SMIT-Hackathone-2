import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { triageIssue } from '../services/aiTriageService';
import { ISSUE_CATEGORIES, ISSUE_PRIORITIES } from '../data/demoAssets';
import { Sparkles, Loader2 } from 'lucide-react';

export default function IssueForm({ assetCode, onClose, onSuccess }) {
  const { addIssue, assets } = useApp();
  const { user } = useAuth();
  const { addToast } = useToast();
  const [errors, setErrors] = useState({});
  const [triaging, setTriaging] = useState(false);
  const [triageResult, setTriageResult] = useState(null);
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    category: '',
    assetCode: assetCode || '',
    reportedBy: user?.name || '',
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  // AI Triage on description change (debounced)
  useEffect(() => {
    if (form.description.length < 10) {
      setTriageResult(null);
      return;
    }

    const timer = setTimeout(() => {
      setTriaging(true);
      // Simulate AI processing delay
      setTimeout(() => {
        const result = triageIssue(form.description);
        setTriageResult(result);
        setTriaging(false);
      }, 600);
    }, 500);

    return () => clearTimeout(timer);
  }, [form.description]);

  const applyTriage = () => {
    if (!triageResult) return;
    setForm((prev) => ({
      ...prev,
      title: triageResult.title,
      priority: triageResult.priority,
      category: triageResult.category,
    }));
    setTriageResult(null);
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.description.trim()) newErrors.description = 'Description is required';
    if (!form.category) newErrors.category = 'Category is required';
    if (!form.assetCode) newErrors.assetCode = 'Asset is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const issue = addIssue(form);
    addToast('Issue reported successfully!');
    onSuccess?.(issue);
    onClose?.();
  };

  const inputClass = (field) =>
    `w-full px-3.5 py-2.5 bg-slate-800/60 border rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all ${
      errors[field]
        ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/10'
        : 'border-slate-700/50 focus:border-violet-500/50 focus:ring-violet-500/10'
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Description first (for AI triage) */}
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1.5">
          Describe the Issue <span className="text-red-400">*</span>
        </label>
        <textarea
          value={form.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Describe the problem in detail... (e.g. 'AC leaking and not cooling properly')"
          rows={3}
          className={inputClass('description')}
        />
        {errors.description && <p className="text-xs text-red-400 mt-1">{errors.description}</p>}
      </div>

      {/* AI Triage Suggestion */}
      {(triaging || triageResult) && (
        <div className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-4 animate-fade-in">
          <div className="flex items-center gap-2 mb-2.5">
            {triaging ? (
              <Loader2 size={16} className="text-violet-400 animate-spin" />
            ) : (
              <Sparkles size={16} className="text-violet-400" />
            )}
            <span className="text-xs font-semibold text-violet-400">
              {triaging ? 'AI Analyzing...' : 'AI Triage Suggestion'}
            </span>
            {triageResult && (
              <span className={`ml-auto text-[10px] px-2 py-0.5 rounded-full font-medium ${
                triageResult.confidence === 'High'
                  ? 'bg-emerald-500/15 text-emerald-400'
                  : 'bg-amber-500/15 text-amber-400'
              }`}>
                {triageResult.confidence} Confidence
              </span>
            )}
          </div>
          {triageResult && !triaging && (
            <>
              <div className="grid grid-cols-3 gap-3 mb-3">
                <div>
                  <p className="text-[10px] text-slate-500 mb-0.5">Title</p>
                  <p className="text-xs text-white font-medium">{triageResult.title}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 mb-0.5">Priority</p>
                  <p className={`text-xs font-medium ${
                    triageResult.priority === 'Critical' ? 'text-red-400' :
                    triageResult.priority === 'High' ? 'text-amber-400' :
                    triageResult.priority === 'Medium' ? 'text-blue-400' : 'text-slate-400'
                  }`}>{triageResult.priority}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 mb-0.5">Category</p>
                  <p className="text-xs text-white font-medium">{triageResult.category}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={applyTriage}
                className="w-full py-2 rounded-lg bg-violet-600/30 border border-violet-500/20 text-xs font-medium text-violet-300 hover:bg-violet-600/50 transition-all"
              >
                ✨ Apply AI Suggestion
              </button>
            </>
          )}
        </div>
      )}

      {/* Title */}
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1.5">
          Issue Title <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={form.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="Brief title for the issue"
          className={inputClass('title')}
        />
        {errors.title && <p className="text-xs text-red-400 mt-1">{errors.title}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Asset */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">
            Asset <span className="text-red-400">*</span>
          </label>
          <select
            value={form.assetCode}
            onChange={(e) => handleChange('assetCode', e.target.value)}
            className={inputClass('assetCode')}
            disabled={!!assetCode}
          >
            <option value="">Select asset</option>
            {assets.map((a) => (
              <option key={a.code} value={a.code}>{a.name} ({a.code})</option>
            ))}
          </select>
          {errors.assetCode && <p className="text-xs text-red-400 mt-1">{errors.assetCode}</p>}
        </div>

        {/* Priority */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Priority</label>
          <select
            value={form.priority}
            onChange={(e) => handleChange('priority', e.target.value)}
            className={inputClass('priority')}
          >
            {ISSUE_PRIORITIES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">
            Category <span className="text-red-400">*</span>
          </label>
          <select
            value={form.category}
            onChange={(e) => handleChange('category', e.target.value)}
            className={inputClass('category')}
          >
            <option value="">Select category</option>
            {ISSUE_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.category && <p className="text-xs text-red-400 mt-1">{errors.category}</p>}
        </div>

        {/* Reported By */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Reported By</label>
          <input
            type="text"
            value={form.reportedBy}
            onChange={(e) => handleChange('reportedBy', e.target.value)}
            placeholder="Your name"
            className={inputClass('reportedBy')}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-slate-800/60">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-slate-800 transition-all border border-slate-700/50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 shadow-lg shadow-red-500/20 transition-all"
        >
          Report Issue
        </button>
      </div>
    </form>
  );
}
