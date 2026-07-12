import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ISSUE_CATEGORIES, ISSUE_PRIORITIES, ISSUE_STATUSES } from '../data/demoAssets';
import { PageHeader, EmptyState } from '../components/Common';
import SearchFilter from '../components/SearchFilter';
import Modal from '../components/Modal';
import IssueForm from '../components/IssueForm';
import MaintenanceForm from '../components/MaintenanceForm';
import { StatusBadge, PriorityBadge } from '../components/StatusBadge';
import { formatDateTime, getValidNextStatuses } from '../utils/helpers';
import {
  Plus,
  AlertTriangle,
  ChevronRight,
  MapPin,
  ArrowRight,
  Wrench,
  Clock,
  User,
} from 'lucide-react';

export default function IssuesPage() {
  const { issues, assets, updateIssueStatus, addMaintenanceRecord, maintenance } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [showMaintenanceForm, setShowMaintenanceForm] = useState(false);

  const filtered = issues.filter((i) => {
    const matchesSearch =
      !search ||
      i.title.toLowerCase().includes(search.toLowerCase()) ||
      i.assetCode.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || i.status === statusFilter;
    const matchesPriority = !priorityFilter || i.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const sorted = [...filtered].sort((a, b) => {
    // Critical first, then by date
    const priorityOrder = { Critical: 0, High: 1, Medium: 2, Low: 3 };
    const pDiff = (priorityOrder[a.priority] || 3) - (priorityOrder[b.priority] || 3);
    if (pDiff !== 0) return pDiff;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const handleStatusAdvance = (issue, newStatus) => {
    if (newStatus === 'Resolved') {
      // Check if maintenance record exists
      const hasMaintenance = maintenance.some((m) => m.issueId === issue.id);
      if (!hasMaintenance) {
        setSelectedIssue(issue);
        setShowMaintenanceForm(true);
        return;
      }
    }
    updateIssueStatus(issue.id, newStatus);
    if (selectedIssue?.id === issue.id) {
      setSelectedIssue({ ...issue, status: newStatus });
    }
  };

  const handleMaintenanceSubmit = (record) => {
    addMaintenanceRecord(record);
    if (selectedIssue) {
      updateIssueStatus(selectedIssue.id, 'Resolved');
      setSelectedIssue({ ...selectedIssue, status: 'Resolved' });
    }
    setShowMaintenanceForm(false);
  };

  const getAssetName = (code) => {
    const asset = assets.find((a) => a.code === code);
    return asset?.name || code;
  };

  const statusWorkflow = ['Reported', 'Assigned', 'Inspection', 'Maintenance', 'Resolved'];

  return (
    <div>
      <PageHeader
        title="Issue Management"
        description={`${issues.filter((i) => i.status !== 'Resolved').length} open issues requiring attention`}
        actions={
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 shadow-lg shadow-red-500/20 transition-all"
          >
            <Plus size={16} />
            Report Issue
          </button>
        }
      />

      <SearchFilter
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search issues..."
        filters={[
          {
            label: 'All Statuses',
            value: statusFilter,
            options: ISSUE_STATUSES,
            onChange: setStatusFilter,
          },
          {
            label: 'All Priorities',
            value: priorityFilter,
            options: ISSUE_PRIORITIES,
            onChange: setPriorityFilter,
          },
        ]}
      />

      {sorted.length === 0 ? (
        <EmptyState
          icon={AlertTriangle}
          title="No issues found"
          description={
            search || statusFilter || priorityFilter
              ? 'Try adjusting your search or filters.'
              : 'All clear! No issues have been reported.'
          }
        />
      ) : (
        <div className="space-y-3">
          {sorted.map((issue) => (
            <div
              key={issue.id}
              onClick={() => setSelectedIssue(issue)}
              className={`
                group relative p-4 rounded-2xl border cursor-pointer transition-all duration-300
                hover:shadow-lg hover:-translate-y-0.5
                ${issue.priority === 'Critical'
                  ? 'bg-red-500/5 border-red-500/20 hover:border-red-500/40 hover:shadow-red-500/5'
                  : 'bg-slate-800/40 border-slate-700/30 hover:border-violet-500/30 hover:shadow-violet-500/5'
                }
              `}
            >
              <div className="flex items-start gap-4">
                {/* Priority indicator */}
                <div className={`w-1 self-stretch rounded-full shrink-0 ${
                  issue.priority === 'Critical' ? 'bg-red-500' :
                  issue.priority === 'High' ? 'bg-amber-500' :
                  issue.priority === 'Medium' ? 'bg-blue-500' : 'bg-slate-600'
                }`} />

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">
                        {issue.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <MapPin size={11} />
                          {getAssetName(issue.assetCode)}
                        </span>
                        <span className="text-xs text-slate-600 flex items-center gap-1">
                          <Clock size={11} />
                          {formatDateTime(issue.createdAt)}
                        </span>
                        {issue.reportedBy && (
                          <span className="text-xs text-slate-600 flex items-center gap-1">
                            <User size={11} />
                            {issue.reportedBy}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <PriorityBadge priority={issue.priority} size="xs" />
                      <StatusBadge status={issue.status} size="xs" />
                    </div>
                  </div>

                  {/* Description preview */}
                  <p className="text-xs text-slate-400 mt-2 line-clamp-1">{issue.description}</p>

                  {/* Workflow progress */}
                  <div className="flex items-center gap-1 mt-3">
                    {statusWorkflow.map((s, idx) => (
                      <div key={s} className="flex items-center">
                        <div className={`w-2 h-2 rounded-full ${
                          statusWorkflow.indexOf(issue.status) >= idx
                            ? 'bg-violet-500'
                            : 'bg-slate-700'
                        }`} />
                        {idx < statusWorkflow.length - 1 && (
                          <div className={`w-6 h-0.5 ${
                            statusWorkflow.indexOf(issue.status) > idx
                              ? 'bg-violet-500/50'
                              : 'bg-slate-800'
                          }`} />
                        )}
                      </div>
                    ))}
                    <span className="text-[10px] text-slate-600 ml-2">
                      {statusWorkflow.indexOf(issue.status) + 1}/{statusWorkflow.length}
                    </span>
                  </div>
                </div>

                <ChevronRight size={16} className="text-slate-600 group-hover:text-violet-400 transition-colors shrink-0 mt-1" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Issue Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Report New Issue"
        size="lg"
      >
        <IssueForm onClose={() => setShowCreateModal(false)} />
      </Modal>

      {/* Issue Detail Modal */}
      <Modal
        isOpen={!!selectedIssue && !showMaintenanceForm}
        onClose={() => setSelectedIssue(null)}
        title="Issue Details"
        size="lg"
      >
        {selectedIssue && (
          <div className="space-y-5">
            {/* Issue info */}
            <div>
              <h3 className="text-lg font-bold text-white mb-1">{selectedIssue.title}</h3>
              <p className="text-sm text-slate-400">{selectedIssue.description}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/20">
                <p className="text-[10px] text-slate-500 mb-1">Priority</p>
                <PriorityBadge priority={selectedIssue.priority} />
              </div>
              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/20">
                <p className="text-[10px] text-slate-500 mb-1">Status</p>
                <StatusBadge status={selectedIssue.status} />
              </div>
              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/20">
                <p className="text-[10px] text-slate-500 mb-1">Category</p>
                <p className="text-sm text-white">{selectedIssue.category}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/20">
                <p className="text-[10px] text-slate-500 mb-1">Asset</p>
                <p className="text-sm text-white">{getAssetName(selectedIssue.assetCode)}</p>
              </div>
            </div>

            {/* Workflow */}
            <div className="border-t border-slate-700/30 pt-4">
              <h4 className="text-sm font-semibold text-white mb-3">Status Workflow</h4>
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                {statusWorkflow.map((s, idx) => {
                  const isCurrent = s === selectedIssue.status;
                  const isPast = statusWorkflow.indexOf(selectedIssue.status) > idx;
                  return (
                    <div key={s} className="flex items-center gap-2">
                      <span className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                        isCurrent ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/20' :
                        isPast ? 'bg-emerald-500/15 text-emerald-400' :
                        'bg-slate-800 text-slate-500'
                      }`}>
                        {s}
                      </span>
                      {idx < statusWorkflow.length - 1 && (
                        <ArrowRight size={14} className={isPast ? 'text-emerald-500' : 'text-slate-700'} />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Advance button */}
              {selectedIssue.status !== 'Resolved' && (
                <div className="flex gap-2">
                  {getValidNextStatuses(selectedIssue.status).map((next) => (
                    <button
                      key={next}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStatusAdvance(selectedIssue, next);
                      }}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        next === 'Resolved'
                          ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-500/20'
                          : 'bg-violet-600/80 text-white hover:bg-violet-500 shadow-lg shadow-violet-500/20'
                      }`}
                    >
                      <ArrowRight size={14} />
                      Move to {next}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Metadata */}
            <div className="border-t border-slate-700/30 pt-4">
              <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  Created: {formatDateTime(selectedIssue.createdAt)}
                </span>
                {selectedIssue.reportedBy && (
                  <span className="flex items-center gap-1">
                    <User size={12} />
                    Reported by: {selectedIssue.reportedBy}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Maintenance Form Modal (for resolving) */}
      <Modal
        isOpen={showMaintenanceForm}
        onClose={() => setShowMaintenanceForm(false)}
        title="Add Maintenance Record"
        size="md"
      >
        {selectedIssue && (
          <MaintenanceForm
            issueId={selectedIssue.id}
            assetCode={selectedIssue.assetCode}
            onClose={() => setShowMaintenanceForm(false)}
            onSubmit={handleMaintenanceSubmit}
          />
        )}
      </Modal>
    </div>
  );
}
