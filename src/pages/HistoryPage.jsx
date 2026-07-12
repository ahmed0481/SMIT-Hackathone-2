import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader, EmptyState } from '../components/Common';
import SearchFilter from '../components/SearchFilter';
import HistoryTimeline from '../components/HistoryTimeline';
import { Clock } from 'lucide-react';

export default function HistoryPage() {
  const { history, assets } = useApp();
  const [search, setSearch] = useState('');
  const [assetFilter, setAssetFilter] = useState('');

  const filtered = history.filter((h) => {
    const matchesSearch =
      !search ||
      h.action.toLowerCase().includes(search.toLowerCase()) ||
      h.details.toLowerCase().includes(search.toLowerCase()) ||
      h.assetCode.toLowerCase().includes(search.toLowerCase());
    const matchesAsset = !assetFilter || h.assetCode === assetFilter;
    return matchesSearch && matchesAsset;
  });

  const uniqueCodes = [...new Set(history.map((h) => h.assetCode))];

  return (
    <div>
      <PageHeader
        title="Asset History"
        description={`${history.length} events tracked across all assets`}
      />

      <SearchFilter
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search history events..."
        filters={[
          {
            label: 'All Assets',
            value: assetFilter,
            options: uniqueCodes,
            onChange: setAssetFilter,
          },
        ]}
      />

      {/* History Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total Events', value: history.length, color: 'violet' },
          { label: 'Assets Created', value: history.filter((h) => h.action === 'Asset Created').length, color: 'emerald' },
          { label: 'Issues Reported', value: history.filter((h) => h.action === 'Issue Reported').length, color: 'red' },
          { label: 'Maintenance', value: history.filter((h) => h.action === 'Maintenance Added').length, color: 'amber' },
        ].map(({ label, value, color }) => (
          <div key={label} className={`p-4 rounded-xl bg-${color}-500/10 border border-${color}-500/20`}>
            <p className="text-[10px] text-slate-500 uppercase tracking-wide">{label}</p>
            <p className="text-xl font-bold text-white mt-1">{value}</p>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="bg-slate-800/30 border border-slate-700/30 rounded-2xl p-5">
        {filtered.length === 0 ? (
          <EmptyState
            icon={Clock}
            title="No events found"
            description="History events will appear here as actions are performed on assets."
          />
        ) : (
          <HistoryTimeline history={filtered} showAssetCode maxItems={100} />
        )}
      </div>
    </div>
  );
}
