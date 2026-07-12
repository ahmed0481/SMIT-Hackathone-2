import { MapPin, Calendar, QrCode, Eye, Tag } from 'lucide-react';
import { StatusBadge, ConditionBadge } from './StatusBadge';
import { formatDate } from '../utils/helpers';

export default function AssetCard({ asset, onView, onQR }) {
  const categoryIcons = {
    HVAC: '❄️',
    Elevator: '🛗',
    Safety: '🔥',
    Electrical: '⚡',
    Plumbing: '🔧',
    Security: '📷',
    General: '📦',
  };

  return (
    <div className="group relative bg-slate-800/40 border border-slate-700/30 rounded-2xl p-5 hover:border-violet-500/30 hover:shadow-lg hover:shadow-violet-500/5 hover:-translate-y-0.5 transition-all duration-300">
      {/* Top row */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <span className="text-xl">{categoryIcons[asset.category] || '📦'}</span>
          <div>
            <h3 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors line-clamp-1">
              {asset.name}
            </h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Tag size={11} className="text-slate-500" />
              <span className="text-[11px] font-mono text-slate-500">{asset.code}</span>
            </div>
          </div>
        </div>
        <StatusBadge status={asset.status} size="xs" />
      </div>

      {/* Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <MapPin size={12} className="text-slate-500 shrink-0" />
          <span className="truncate">{asset.location}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Calendar size={12} className="text-slate-500 shrink-0" />
          <span>Next service: {formatDate(asset.nextServiceDate)}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-700/30">
        <ConditionBadge condition={asset.condition} />
        <div className="flex gap-1.5">
          <button
            onClick={() => onQR?.(asset)}
            className="p-2 rounded-lg text-slate-500 hover:text-violet-400 hover:bg-violet-500/10 transition-all"
            title="QR Code"
          >
            <QrCode size={15} />
          </button>
          <button
            onClick={() => onView?.(asset)}
            className="p-2 rounded-lg text-slate-500 hover:text-violet-400 hover:bg-violet-500/10 transition-all"
            title="View Details"
          >
            <Eye size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
