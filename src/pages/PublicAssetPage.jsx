import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { useApp } from '../context/AppContext';
import { StatusBadge, ConditionBadge } from '../components/StatusBadge';
import IssueForm from '../components/IssueForm';
import Modal from '../components/Modal';
import { formatDate, formatDateTime } from '../utils/helpers';
import {
  MapPin,
  Calendar,
  Tag,
  AlertTriangle,
  Clock,
  Zap,
  ArrowLeft,
  CheckCircle,
  Shield,
} from 'lucide-react';

export default function PublicAssetPage() {
  const { code } = useParams();
  const { getAssetByCode, getIssuesForAsset, history } = useApp();
  const [showReportForm, setShowReportForm] = useState(false);
  const [reported, setReported] = useState(false);

  const asset = getAssetByCode(code);

  if (!asset) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-20 h-20 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
            <AlertTriangle size={32} className="text-red-400" />
          </div>
          <h1 className="text-xl font-bold text-white mb-2">Asset Not Found</h1>
          <p className="text-sm text-slate-400 mb-6">
            No asset with code <span className="font-mono text-violet-400">{code}</span> was found.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-violet-400 bg-violet-500/10 border border-violet-500/20 hover:bg-violet-500/20 transition-all"
          >
            <ArrowLeft size={14} />
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const recentIssues = getIssuesForAsset(code)
    .filter((i) => i.status !== 'Resolved')
    .slice(0, 3);

  const assetHistory = history
    .filter((h) => h.assetCode === code)
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-600/20 to-indigo-600/20 border-b border-slate-800/60">
        <div className="max-w-lg mx-auto px-4 py-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Zap size={20} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-white tracking-wide">MaintainIQ</p>
              <p className="text-[10px] text-slate-400">Asset Information Portal</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-5">
        {/* Asset Header */}
        <div className="bg-slate-800/40 border border-slate-700/30 rounded-2xl p-5">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h1 className="text-lg font-bold text-white">{asset.name}</h1>
              <div className="flex items-center gap-1.5 mt-1">
                <Tag size={12} className="text-slate-500" />
                <span className="text-xs font-mono text-slate-400">{asset.code}</span>
              </div>
            </div>
            <StatusBadge status={asset.status} />
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-800/40 border border-slate-700/30 rounded-xl p-4">
            <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-1">Category</p>
            <p className="text-sm font-medium text-white">{asset.category}</p>
          </div>
          <div className="bg-slate-800/40 border border-slate-700/30 rounded-xl p-4">
            <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-1">Condition</p>
            <ConditionBadge condition={asset.condition} />
          </div>
          <div className="bg-slate-800/40 border border-slate-700/30 rounded-xl p-4 col-span-2">
            <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-1">Location</p>
            <p className="text-sm text-white flex items-center gap-1.5">
              <MapPin size={13} className="text-violet-400" />
              {asset.location}
            </p>
          </div>
          <div className="bg-slate-800/40 border border-slate-700/30 rounded-xl p-4">
            <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-1">Last Service</p>
            <p className="text-sm text-white flex items-center gap-1.5">
              <Calendar size={13} className="text-emerald-400" />
              {formatDate(asset.lastServiceDate)}
            </p>
          </div>
          <div className="bg-slate-800/40 border border-slate-700/30 rounded-xl p-4">
            <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-1">Next Service</p>
            <p className="text-sm text-white flex items-center gap-1.5">
              <Calendar size={13} className="text-amber-400" />
              {formatDate(asset.nextServiceDate)}
            </p>
          </div>
        </div>

        {/* Recent Activity */}
        {assetHistory.length > 0 && (
          <div className="bg-slate-800/40 border border-slate-700/30 rounded-2xl p-5">
            <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Clock size={14} className="text-violet-400" />
              Recent Activity
            </h2>
            <div className="space-y-2.5">
              {assetHistory.map((h) => (
                <div key={h.id} className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-violet-500 mt-1.5 shrink-0" />
                  <div>
                    <p className="text-xs text-white font-medium">{h.action}</p>
                    <p className="text-[11px] text-slate-500">{h.details}</p>
                    <p className="text-[10px] text-slate-600 mt-0.5">{formatDateTime(h.timestamp)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Active Issues Warning */}
        {recentIssues.length > 0 && (
          <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-5">
            <h2 className="text-sm font-semibold text-red-400 mb-3 flex items-center gap-2">
              <AlertTriangle size={14} />
              Active Issues ({recentIssues.length})
            </h2>
            <div className="space-y-2">
              {recentIssues.map((issue) => (
                <div key={issue.id} className="p-3 rounded-xl bg-slate-900/50 border border-slate-700/20">
                  <p className="text-xs text-white font-medium">{issue.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <StatusBadge status={issue.status} size="xs" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Report Issue Button */}
        {reported ? (
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5 text-center">
            <CheckCircle size={32} className="text-emerald-400 mx-auto mb-2" />
            <h3 className="text-sm font-semibold text-emerald-400">Issue Reported Successfully!</h3>
            <p className="text-xs text-slate-400 mt-1">Our team will review and address the issue.</p>
            <button
              onClick={() => setReported(false)}
              className="mt-3 text-xs text-violet-400 hover:text-violet-300 underline"
            >
              Report another issue
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowReportForm(true)}
            className="w-full py-4 rounded-2xl text-sm font-semibold text-white bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 shadow-lg shadow-red-500/20 transition-all flex items-center justify-center gap-2"
          >
            <AlertTriangle size={18} />
            Report an Issue
          </button>
        )}

        {/* Footer */}
        <div className="text-center pt-4 pb-8">
          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-600">
            <Shield size={12} />
            Powered by MaintainIQ
          </div>
        </div>
      </div>

      {/* Report Issue Modal */}
      <Modal
        isOpen={showReportForm}
        onClose={() => setShowReportForm(false)}
        title="Report an Issue"
        size="md"
      >
        <IssueForm
          assetCode={code}
          onClose={() => setShowReportForm(false)}
          onSuccess={() => {
            setShowReportForm(false);
            setReported(true);
          }}
        />
      </Modal>
    </div>
  );
}
