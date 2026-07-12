export function StatusBadge({ status, size = 'sm' }) {
  const config = {
    // Asset statuses
    Operational: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-emerald-500/5',
    Maintenance: 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-amber-500/5',
    Issue: 'bg-red-500/10 text-red-400 border-red-500/20 shadow-red-500/5',
    Decommissioned: 'bg-slate-500/10 text-slate-400 border-slate-500/20 shadow-slate-500/5',
    // Issue statuses
    Reported: 'bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-blue-500/5',
    Assigned: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20 shadow-indigo-500/5',
    Inspection: 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-amber-500/5',
    Resolved: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-emerald-500/5',
  };

  const dotColor = {
    Operational: 'bg-emerald-400',
    Maintenance: 'bg-amber-400',
    Issue: 'bg-red-400',
    Decommissioned: 'bg-slate-400',
    Reported: 'bg-blue-400',
    Assigned: 'bg-indigo-400',
    Inspection: 'bg-amber-400',
    Resolved: 'bg-emerald-400',
  };

  const sizeClasses = {
    xs: 'text-[10px] px-2 py-0.5',
    sm: 'text-xs px-2.5 py-1',
    md: 'text-sm px-3 py-1.5',
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 rounded-full border font-medium shadow-sm
        ${config[status] || 'bg-slate-500/10 text-slate-400 border-slate-500/20'}
        ${sizeClasses[size]}
      `}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor[status] || 'bg-slate-400'} ${
        status === 'Issue' || status === 'Reported' ? 'animate-pulse' : ''
      }`} />
      {status}
    </span>
  );
}

export function PriorityBadge({ priority, size = 'sm' }) {
  const config = {
    Low: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
    Medium: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    High: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    Critical: 'bg-red-500/10 text-red-400 border-red-500/20 animate-pulse',
  };

  const sizeClasses = {
    xs: 'text-[10px] px-2 py-0.5',
    sm: 'text-xs px-2.5 py-1',
    md: 'text-sm px-3 py-1.5',
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 rounded-full border font-medium
        ${config[priority] || 'bg-slate-500/10 text-slate-400 border-slate-500/20'}
        ${sizeClasses[size]}
      `}
    >
      {priority === 'Critical' && <span className="text-red-500">⚠</span>}
      {priority}
    </span>
  );
}

export function ConditionBadge({ condition }) {
  const config = {
    Excellent: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Good: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
    Fair: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    Poor: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    Critical: 'bg-red-500/10 text-red-400 border-red-500/20',
  };

  return (
    <span
      className={`
        inline-flex items-center rounded-full border text-xs px-2.5 py-1 font-medium
        ${config[condition] || 'bg-slate-500/10 text-slate-400 border-slate-500/20'}
      `}
    >
      {condition}
    </span>
  );
}
