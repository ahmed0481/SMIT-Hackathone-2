import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { PageHeader, StatCard } from '../components/Common';
import HistoryTimeline from '../components/HistoryTimeline';
import { StatusBadge, PriorityBadge } from '../components/StatusBadge';
import { useNavigate } from 'react-router';
import {
  Box,
  CheckCircle,
  Wrench,
  AlertTriangle,
  AlertOctagon,
  DollarSign,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';

export default function DashboardPage() {
  const { stats, issues, history, assets } = useApp();
  const { user } = useAuth();
  const navigate = useNavigate();

  const basePath = user?.role === 'admin' ? '/admin' : '/technician';

  const recentIssues = [...issues]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const recentHistory = history.slice(0, 8);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Monitor your assets, track issues, and manage maintenance at a glance."
      />

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={Box}
          label="Total Assets"
          value={stats.totalAssets}
          color="violet"
        />
        <StatCard
          icon={CheckCircle}
          label="Operational"
          value={stats.operational}
          color="emerald"
        />
        <StatCard
          icon={AlertTriangle}
          label="Open Issues"
          value={stats.openIssues}
          color="amber"
        />
        <StatCard
          icon={AlertOctagon}
          label="Critical Issues"
          value={stats.criticalIssues}
          color="red"
        />
      </div>

      {/* Second row stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard
          icon={Wrench}
          label="In Maintenance"
          value={stats.inMaintenance}
          color="amber"
        />
        <StatCard
          icon={AlertTriangle}
          label="With Issues"
          value={stats.withIssues}
          color="red"
        />
        <StatCard
          icon={DollarSign}
          label="Total Maintenance Cost"
          value={`$${stats.totalMaintenanceCost.toLocaleString()}`}
          color="blue"
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Issues */}
        <div className="bg-slate-800/30 border border-slate-700/30 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white">Recent Issues</h2>
            <button
              onClick={() => navigate(`${basePath}/issues`)}
              className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1 transition-colors"
            >
              View all <ArrowRight size={12} />
            </button>
          </div>

          {recentIssues.length === 0 ? (
            <p className="text-sm text-slate-500 text-center py-8">No issues reported</p>
          ) : (
            <div className="space-y-2">
              {recentIssues.map((issue) => (
                <div
                  key={issue.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/40 border border-slate-700/20 hover:border-slate-700/50 transition-colors cursor-pointer"
                  onClick={() => navigate(`${basePath}/issues`)}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white font-medium truncate">{issue.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {assets.find((a) => a.code === issue.assetCode)?.name || issue.assetCode}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <PriorityBadge priority={issue.priority} size="xs" />
                    <StatusBadge status={issue.status} size="xs" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="bg-slate-800/30 border border-slate-700/30 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white">Recent Activity</h2>
            <button
              onClick={() => navigate(`${basePath}/history`)}
              className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1 transition-colors"
            >
              View all <ArrowRight size={12} />
            </button>
          </div>
          <HistoryTimeline history={recentHistory} showAssetCode maxItems={8} />
        </div>
      </div>

      {/* Asset Health Overview */}
      <div className="mt-6 bg-slate-800/30 border border-slate-700/30 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <TrendingUp size={16} className="text-violet-400" />
            Asset Health Overview
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {assets.slice(0, 6).map((asset) => (
            <div
              key={asset.id}
              onClick={() => navigate(`${basePath}/assets`)}
              className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/20 hover:border-violet-500/30 cursor-pointer transition-all group"
            >
              <p className="text-xs font-medium text-white group-hover:text-violet-300 truncate transition-colors">
                {asset.name}
              </p>
              <p className="text-[10px] font-mono text-slate-500 mt-0.5">{asset.code}</p>
              <div className="mt-2">
                <StatusBadge status={asset.status} size="xs" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
