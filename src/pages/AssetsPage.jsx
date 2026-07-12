import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, STATUSES } from '../data/demoAssets';
import { PageHeader, EmptyState } from '../components/Common';
import SearchFilter from '../components/SearchFilter';
import AssetCard from '../components/AssetCard';
import AssetForm from '../components/AssetForm';
import QRCodeDisplay from '../components/QRCodeDisplay';
import HistoryTimeline from '../components/HistoryTimeline';
import IssueForm from '../components/IssueForm';
import { StatusBadge, ConditionBadge, PriorityBadge } from '../components/StatusBadge';
import Modal from '../components/Modal';
import { formatDate } from '../utils/helpers';
import {
  Plus,
  Box,
  MapPin,
  Calendar,
  Tag,
  QrCode,
  AlertTriangle,
  Wrench,
  Clock,
} from 'lucide-react';

export default function AssetsPage() {
  const { assets, history, getIssuesForAsset, getMaintenanceForAsset } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [qrAsset, setQrAsset] = useState(null);
  const [showIssueForm, setShowIssueForm] = useState(false);

  // Filter assets
  const filtered = assets.filter((a) => {
    const matchesSearch =
      !search ||
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.code.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || a.status === statusFilter;
    const matchesCategory = !categoryFilter || a.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const assetHistory = selectedAsset
    ? history.filter((h) => h.assetCode === selectedAsset.code)
    : [];

  const assetIssues = selectedAsset ? getIssuesForAsset(selectedAsset.code) : [];
  const assetMaintenance = selectedAsset ? getMaintenanceForAsset(selectedAsset.code) : [];

  return (
    <div>
      <PageHeader
        title="Asset Management"
        description={`${assets.length} assets tracked across your facility`}
        actions={
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-500/20 transition-all"
          >
            <Plus size={16} />
            Add Asset
          </button>
        }
      />

      <SearchFilter
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by name or code..."
        filters={[
          {
            label: 'All Statuses',
            value: statusFilter,
            options: STATUSES,
            onChange: setStatusFilter,
          },
          {
            label: 'All Categories',
            value: categoryFilter,
            options: CATEGORIES,
            onChange: setCategoryFilter,
          },
        ]}
      />

      {/* Asset Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Box}
          title="No assets found"
          description={search || statusFilter || categoryFilter
            ? 'Try adjusting your search or filter criteria.'
            : 'Get started by adding your first asset.'}
          action={
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 rounded-xl text-sm font-medium text-white bg-violet-600 hover:bg-violet-500 transition-all"
            >
              Add Asset
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((asset) => (
            <AssetCard
              key={asset.id}
              asset={asset}
              onView={(a) => setSelectedAsset(a)}
              onQR={(a) => setQrAsset(a)}
            />
          ))}
        </div>
      )}

      {/* Create Asset Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Add New Asset"
        size="lg"
      >
        <AssetForm onClose={() => setShowCreateModal(false)} />
      </Modal>

      {/* QR Code Modal */}
      <Modal
        isOpen={!!qrAsset}
        onClose={() => setQrAsset(null)}
        title="QR Code"
        size="sm"
      >
        {qrAsset && (
          <QRCodeDisplay assetCode={qrAsset.code} assetName={qrAsset.name} />
        )}
      </Modal>

      {/* Asset Detail Modal */}
      <Modal
        isOpen={!!selectedAsset}
        onClose={() => { setSelectedAsset(null); setShowIssueForm(false); }}
        title="Asset Details"
        size="xl"
      >
        {selectedAsset && (
          <div className="space-y-6">
            {/* Header Info */}
            <div className="flex flex-col sm:flex-row gap-6">
              {/* Left: Details */}
              <div className="flex-1 space-y-4">
                <div className="flex items-start gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-white">{selectedAsset.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Tag size={12} className="text-slate-500" />
                      <span className="text-xs font-mono text-slate-400">{selectedAsset.code}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/20">
                    <p className="text-[10px] text-slate-500 mb-1">Status</p>
                    <StatusBadge status={selectedAsset.status} />
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/20">
                    <p className="text-[10px] text-slate-500 mb-1">Condition</p>
                    <ConditionBadge condition={selectedAsset.condition} />
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/20">
                    <p className="text-[10px] text-slate-500 mb-1">Category</p>
                    <p className="text-sm text-white">{selectedAsset.category}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/20">
                    <p className="text-[10px] text-slate-500 mb-1">Location</p>
                    <p className="text-sm text-white flex items-center gap-1">
                      <MapPin size={12} className="text-slate-500" />
                      {selectedAsset.location}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/20">
                    <p className="text-[10px] text-slate-500 mb-1">Last Service</p>
                    <p className="text-sm text-white flex items-center gap-1">
                      <Calendar size={12} className="text-slate-500" />
                      {formatDate(selectedAsset.lastServiceDate)}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/20">
                    <p className="text-[10px] text-slate-500 mb-1">Next Service</p>
                    <p className="text-sm text-white flex items-center gap-1">
                      <Calendar size={12} className="text-slate-500" />
                      {formatDate(selectedAsset.nextServiceDate)}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setQrAsset(selectedAsset)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs text-slate-300 bg-slate-800/60 border border-slate-700/50 hover:border-violet-500/30 transition-all"
                  >
                    <QrCode size={14} /> QR Code
                  </button>
                  <button
                    onClick={() => setShowIssueForm(true)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs text-white bg-red-600/80 border border-red-500/30 hover:bg-red-500 transition-all"
                  >
                    <AlertTriangle size={14} /> Report Issue
                  </button>
                </div>
              </div>
            </div>

            {/* Issue Form */}
            {showIssueForm && (
              <div className="border-t border-slate-700/30 pt-4">
                <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <AlertTriangle size={14} className="text-red-400" />
                  Report New Issue
                </h4>
                <IssueForm
                  assetCode={selectedAsset.code}
                  onClose={() => setShowIssueForm(false)}
                  onSuccess={() => setShowIssueForm(false)}
                />
              </div>
            )}

            {/* Issues for this asset */}
            {assetIssues.length > 0 && (
              <div className="border-t border-slate-700/30 pt-4">
                <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <AlertTriangle size={14} className="text-amber-400" />
                  Active Issues ({assetIssues.length})
                </h4>
                <div className="space-y-2">
                  {assetIssues.map((issue) => (
                    <div key={issue.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/40 border border-slate-700/20">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white truncate">{issue.title}</p>
                      </div>
                      <PriorityBadge priority={issue.priority} size="xs" />
                      <StatusBadge status={issue.status} size="xs" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Maintenance records */}
            {assetMaintenance.length > 0 && (
              <div className="border-t border-slate-700/30 pt-4">
                <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <Wrench size={14} className="text-amber-400" />
                  Maintenance Records ({assetMaintenance.length})
                </h4>
                <div className="space-y-2">
                  {assetMaintenance.map((m) => (
                    <div key={m.id} className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/20">
                      <p className="text-sm text-white">{m.notes}</p>
                      <div className="flex gap-3 mt-1.5 text-xs text-slate-500">
                        {m.partsUsed && <span>Parts: {m.partsUsed}</span>}
                        {m.cost > 0 && <span>Cost: ${m.cost}</span>}
                        <span>{formatDate(m.date)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Asset Timeline */}
            <div className="border-t border-slate-700/30 pt-4">
              <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Clock size={14} className="text-violet-400" />
                Asset History
              </h4>
              <HistoryTimeline history={assetHistory} maxItems={20} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
