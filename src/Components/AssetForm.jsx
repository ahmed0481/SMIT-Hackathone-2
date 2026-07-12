import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, STATUSES, CONDITIONS } from '../data/demoAssets';

export default function AssetForm({ onClose, onSuccess }) {
  const { addAsset, isCodeUnique } = useApp();
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: '',
    code: '',
    category: '',
    location: '',
    status: 'Operational',
    condition: 'Good',
    lastServiceDate: '',
    nextServiceDate: '',
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Asset name is required';
    if (!form.code.trim()) newErrors.code = 'Asset code is required';
    else if (!isCodeUnique(form.code.trim().toUpperCase()))
      newErrors.code = 'This asset code already exists';
    if (!form.category) newErrors.category = 'Category is required';
    if (!form.location.trim()) newErrors.location = 'Location is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const asset = addAsset({
      ...form,
      code: form.code.trim().toUpperCase(),
    });
    onSuccess?.(asset);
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-400 mb-1.5">
            Asset Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="e.g. Central HVAC Unit"
            className={inputClass('name')}
          />
          {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
        </div>

        {/* Code */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">
            Asset Code <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={form.code}
            onChange={(e) => handleChange('code', e.target.value.toUpperCase())}
            placeholder="e.g. HVAC-001"
            className={inputClass('code')}
          />
          {errors.code && <p className="text-xs text-red-400 mt-1">{errors.code}</p>}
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
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.category && <p className="text-xs text-red-400 mt-1">{errors.category}</p>}
        </div>

        {/* Location */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-400 mb-1.5">
            Location <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => handleChange('location', e.target.value)}
            placeholder="e.g. Building A - Floor 3"
            className={inputClass('location')}
          />
          {errors.location && <p className="text-xs text-red-400 mt-1">{errors.location}</p>}
        </div>

        {/* Status */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Status</label>
          <select
            value={form.status}
            onChange={(e) => handleChange('status', e.target.value)}
            className={inputClass('status')}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Condition */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Condition</label>
          <select
            value={form.condition}
            onChange={(e) => handleChange('condition', e.target.value)}
            className={inputClass('condition')}
          >
            {CONDITIONS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Last Service Date */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Last Service Date</label>
          <input
            type="date"
            value={form.lastServiceDate}
            onChange={(e) => handleChange('lastServiceDate', e.target.value)}
            className={inputClass('lastServiceDate')}
          />
        </div>

        {/* Next Service Date */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Next Service Date</label>
          <input
            type="date"
            value={form.nextServiceDate}
            onChange={(e) => handleChange('nextServiceDate', e.target.value)}
            className={inputClass('nextServiceDate')}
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
          className="px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-500/20 transition-all"
        >
          Create Asset
        </button>
      </div>
    </form>
  );
}
