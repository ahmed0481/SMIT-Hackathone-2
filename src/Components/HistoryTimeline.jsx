import { formatDateTime } from '../utils/helpers';
import {
  Plus,
  AlertTriangle,
  ArrowRight,
  Wrench,
  CheckCircle,
  Clock,
  User,
} from 'lucide-react';

const iconMap = {
  'Asset Created': { icon: Plus, color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/20' },
  'Issue Reported': { icon: AlertTriangle, color: 'bg-red-500/20 text-red-400 border-red-500/20' },
  'Status Updated': { icon: ArrowRight, color: 'bg-blue-500/20 text-blue-400 border-blue-500/20' },
  'Maintenance Added': { icon: Wrench, color: 'bg-amber-500/20 text-amber-400 border-amber-500/20' },
  'Issue Resolved': { icon: CheckCircle, color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/20' },
};

export default function HistoryTimeline({ history, showAssetCode = false, maxItems = 50 }) {
  const sorted = [...history]
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, maxItems);

  if (sorted.length === 0) {
    return (
      <div className="text-center py-10">
        <Clock size={28} className="text-slate-600 mx-auto mb-2" />
        <p className="text-sm text-slate-500">No history events yet</p>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-[17px] top-2 bottom-2 w-px bg-slate-700/50" />

      <div className="space-y-1">
        {sorted.map((entry, idx) => {
          const config = iconMap[entry.action] || {
            icon: Clock,
            color: 'bg-slate-500/20 text-slate-400 border-slate-500/20',
          };
          const Icon = config.icon;

          return (
            <div
              key={entry.id}
              className="relative flex gap-4 group py-3 px-2 rounded-xl hover:bg-slate-800/30 transition-colors"
              style={{ animationDelay: `${idx * 30}ms` }}
            >
              {/* Icon */}
              <div
                className={`relative z-10 w-[34px] h-[34px] rounded-xl border flex items-center justify-center shrink-0 ${config.color}`}
              >
                <Icon size={15} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 pt-0.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-semibold text-white">{entry.action}</span>
                  {showAssetCode && (
                    <span className="text-[10px] font-mono text-violet-400 bg-violet-500/10 px-1.5 py-0.5 rounded">
                      {entry.assetCode}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">{entry.details}</p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="text-[10px] text-slate-600">{formatDateTime(entry.timestamp)}</span>
                  <div className="flex items-center gap-1">
                    <User size={10} className="text-slate-600" />
                    <span className="text-[10px] text-slate-600">{entry.actor}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
