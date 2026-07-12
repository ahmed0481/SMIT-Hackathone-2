import { useApp } from '../context/AppContext';
import { PageHeader, EmptyState } from '../components/Common';
import { formatDate, formatDateTime } from '../utils/helpers';
import { Wrench, DollarSign, Calendar, Clipboard, Package } from 'lucide-react';

export default function MaintenancePage() {
  const { maintenance, assets } = useApp();

  const sorted = [...maintenance].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const totalCost = maintenance.reduce((sum, m) => sum + (parseFloat(m.cost) || 0), 0);

  const getAssetName = (code) => {
    const asset = assets.find((a) => a.code === code);
    return asset?.name || code;
  };

  return (
    <div>
      <PageHeader
        title="Maintenance Records"
        description={`${maintenance.length} maintenance records documented`}
      />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-500/15 to-amber-600/5 border border-amber-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400">Total Records</p>
              <p className="text-2xl font-bold text-white mt-1">{maintenance.length}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-500/15">
              <Wrench size={20} className="text-amber-400" />
            </div>
          </div>
        </div>
        <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-500/15 to-blue-600/5 border border-blue-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400">Total Cost</p>
              <p className="text-2xl font-bold text-white mt-1">${totalCost.toLocaleString()}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-blue-500/15">
              <DollarSign size={20} className="text-blue-400" />
            </div>
          </div>
        </div>
        <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-500/15 to-emerald-600/5 border border-emerald-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400">Avg. Cost</p>
              <p className="text-2xl font-bold text-white mt-1">
                ${maintenance.length > 0 ? Math.round(totalCost / maintenance.length).toLocaleString() : '0'}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-500/15">
              <DollarSign size={20} className="text-emerald-400" />
            </div>
          </div>
        </div>
      </div>

      {sorted.length === 0 ? (
        <EmptyState
          icon={Wrench}
          title="No maintenance records"
          description="Maintenance records will appear here when issues are resolved with maintenance notes."
        />
      ) : (
        <div className="space-y-3">
          {sorted.map((record) => (
            <div
              key={record.id}
              className="p-5 rounded-2xl bg-slate-800/40 border border-slate-700/30 hover:border-amber-500/20 transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                      {record.assetCode}
                    </span>
                    <span className="text-xs text-slate-500">{getAssetName(record.assetCode)}</span>
                  </div>

                  <div className="flex items-start gap-2 mb-3">
                    <Clipboard size={14} className="text-slate-500 mt-0.5 shrink-0" />
                    <p className="text-sm text-white">{record.notes}</p>
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                    {record.partsUsed && (
                      <span className="flex items-center gap-1">
                        <Package size={12} />
                        {record.partsUsed}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {formatDate(record.date)}
                    </span>
                  </div>
                </div>

                {record.cost > 0 && (
                  <div className="text-right shrink-0">
                    <p className="text-lg font-bold text-white">${record.cost.toLocaleString()}</p>
                    <p className="text-[10px] text-slate-500">Cost</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
