import { useState } from 'react';

export default function MaintenanceForm({ issueId, assetCode, onClose, onSubmit }) {
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    notes: '',
    partsUsed: '',
    cost: '',
    date: new Date().toISOString().split('T')[0],
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.notes.trim()) newErrors.notes = 'Maintenance notes are required';
    if (form.cost && parseFloat(form.cost) < 0) newErrors.cost = 'Cost must be ≥ 0';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit?.({
      ...form,
      issueId,
      assetCode,
      cost: form.cost ? parseFloat(form.cost) : 0,
    });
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
      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 mb-2">
        <p className="text-xs text-amber-400 font-medium">
          ⚠️ A maintenance record is required before resolving this issue.
        </p>
      </div>

      {/* Notes */}
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1.5">
          Maintenance Notes <span className="text-red-400">*</span>
        </label>
        <textarea
          value={form.notes}
          onChange={(e) => handleChange('notes', e.target.value)}
          placeholder="Describe the maintenance work performed..."
          rows={3}
          className={inputClass('notes')}
        />
        {errors.notes && <p className="text-xs text-red-400 mt-1">{errors.notes}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Parts Used */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Parts Used</label>
          <input
            type="text"
            value={form.partsUsed}
            onChange={(e) => handleChange('partsUsed', e.target.value)}
            placeholder="e.g. Filter, Belt, Bearing"
            className={inputClass('partsUsed')}
          />
        </div>

        {/* Cost */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Cost ($)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={form.cost}
            onChange={(e) => handleChange('cost', e.target.value)}
            placeholder="0.00"
            className={inputClass('cost')}
          />
          {errors.cost && <p className="text-xs text-red-400 mt-1">{errors.cost}</p>}
        </div>

        {/* Date */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Service Date</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => handleChange('date', e.target.value)}
            className={inputClass('date')}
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
          className="px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 shadow-lg shadow-amber-500/20 transition-all"
        >
          Save Maintenance Record
        </button>
      </div>
    </form>
  );
}
