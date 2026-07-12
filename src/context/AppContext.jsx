import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { buildSeed } from '../data/seed.js';
import { uid, nowTS } from '../utils/helpers.js';

const AppContext = createContext(null);
const STORAGE_KEY = 'maintainiq_state_v1';
const USER_STORAGE_KEY = 'maintainiq_user_session';

const PREDEFINED_USERS = [
  { id: 'u_admin', email: 'admin@maintainiq.com', password: 'Admin@123', role: 'Administrator', name: 'System Admin' },
  { id: 'u_tech', email: 'tech@maintainiq.com', password: 'Tech@123', role: 'Technician', name: 'Lead Technician' },
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildSeed();
    const parsed = JSON.parse(raw);
    if (!parsed.assets) return buildSeed();
    return parsed;
  } catch { return buildSeed(); }
}

export function AppProvider({ children }) {
  const [state, setState] = useState(() => loadState());
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem(USER_STORAGE_KEY);
      return storedUser ? JSON.parse(storedUser) : null;
    } catch { return null; }
  });
  const [role, setRole] = useState(user ? user.role : 'Public User');
  
  const [currentTechnicianId, setCurrentTechnicianId] = useState(() => {
    const s = loadState();
    return s.technicians?.[0]?.id || null;
  });
  const [route, setRoute] = useState(() => window.location.hash || '#/dashboard');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash || '#/dashboard');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      setRole(user.role);
    } else {
      localStorage.removeItem(USER_STORAGE_KEY);
      setRole('Public User');
    }
  }, [user]);

  const showToast = useCallback((msg, kind = 'info') => {
    setToast({ msg, kind, id: uid() });
    setTimeout(() => setToast(null), 3200);
  }, []);

  const resetDemo = useCallback(() => {
    const fresh = buildSeed();
    setState(fresh);
    setCurrentTechnicianId(fresh.technicians[0].id);
    showToast('Demo data has been reset.', 'success');
  }, [showToast]);

  const login = useCallback((email, password) => {
    const predefined = PREDEFINED_USERS.find(u => u.email === email && u.password === password);
    if (predefined) {
      setUser(predefined);
      showToast('Login successful', 'success');
      return true;
    }
    const publicUsers = state.users || [];
    const publicUser = publicUsers.find(u => u.email === email && u.password === password);
    if (publicUser) {
      setUser(publicUser);
      showToast('Login successful', 'success');
      return true;
    }
    showToast('Invalid credentials', 'error');
    return false;
  }, [state.users, showToast]);

  const signup = useCallback((name, email, password) => {
    if (PREDEFINED_USERS.some(u => u.email === email)) {
      showToast('Email already in use', 'error');
      return false;
    }
    const publicUsers = state.users || [];
    if (publicUsers.some(u => u.email === email)) {
      showToast('Email already in use', 'error');
      return false;
    }
    const newUser = { id: uid(), name, email, password, role: 'Public User' };
    setState(s => ({ ...s, users: [...(s.users || []), newUser] }));
    setUser(newUser);
    showToast('Account created successfully', 'success');
    return true;
  }, [state.users, showToast]);

  const logout = useCallback(() => {
    setUser(null);
    setRoute('#/login');
  }, []);

  const pushHistory = useCallback((assetId, actor, action, relatedIssueId = null) => {
    setState(s => ({
      ...s,
      history: [...s.history, { id: uid(), assetId, timestamp: nowTS(), actor, action, relatedIssueId }]
    }));
  }, []);

  // ASSET operations
  const addAsset = useCallback((data) => {
    let error = null;
    setState(s => {
      const codeExists = s.assets.some(a => a.code.toLowerCase() === data.code.toLowerCase());
      if (codeExists) { error = 'Asset code already exists.'; return s; }
      const asset = { id: uid(), status: 'Operational', currentCondition: 'Good', ...data };
      return {
        ...s,
        assets: [...s.assets, asset],
        history: [...s.history, { id: uid(), assetId: asset.id, timestamp: nowTS(), actor: 'Admin', action: `Asset created: ${asset.name}`, relatedIssueId: null }]
      };
    });
    return error;
  }, []);

  const updateAsset = useCallback((id, patch) => {
    let error = null;
    setState(s => {
      if (patch.code) {
        const dup = s.assets.some(a => a.id !== id && a.code.toLowerCase() === patch.code.toLowerCase());
        if (dup) { error = 'Asset code already exists.'; return s; }
      }
      const prev = s.assets.find(a => a.id === id);
      const nextAssets = s.assets.map(a => a.id === id ? { ...a, ...patch } : a);
      const changes = [];
      if (prev && patch.status && prev.status !== patch.status) changes.push(`Status changed: ${prev.status} → ${patch.status}`);
      if (prev && patch.currentCondition && prev.currentCondition !== patch.currentCondition) changes.push(`Condition changed: ${prev.currentCondition} → ${patch.currentCondition}`);
      if (prev && patch.name && prev.name !== patch.name) changes.push(`Renamed: ${prev.name} → ${patch.name}`);
      if (prev && patch.location && prev.location !== patch.location) changes.push(`Location changed to ${patch.location}`);
      const newHist = changes.map(c => ({ id: uid(), assetId: id, timestamp: nowTS(), actor: 'Admin', action: c, relatedIssueId: null }));
      return { ...s, assets: nextAssets, history: [...s.history, ...newHist] };
    });
    return error;
  }, []);

  const deleteAsset = useCallback((id) => {
    setState(s => ({
      ...s,
      assets: s.assets.filter(a => a.id !== id),
      issues: s.issues.filter(i => i.assetId !== id),
      history: s.history.filter(h => h.assetId !== id),
    }));
  }, []);

  // ISSUE operations
  const addIssue = useCallback((data) => {
    let created = null;
    setState(s => {
      const n = s.issueCounter || 1000;
      const issue = {
        id: uid(),
        issueNumber: `ISS-${n}`,
        status: 'Reported',
        aiSuggested: false,
        userEdited: false,
        maintenanceNotes: '',
        partsReplaced: '',
        cost: 0,
        resolutionDate: null,
        assignedTechnicianId: null,
        createdAt: nowTS(),
        ...data,
      };
      created = issue;
      const assetPatched = s.assets.map(a => {
        if (a.id !== issue.assetId) return a;
        if (a.status === 'Retired' || a.status === 'Out of Service') return a;
        return { ...a, status: 'Issue Reported' };
      });
      const newHistory = [
        { id: uid(), assetId: issue.assetId, timestamp: nowTS(), actor: 'Public', action: `Issue reported: ${issue.title}`, relatedIssueId: issue.id },
      ];
      if (issue.priority === 'Critical') {
        newHistory.push({ id: uid(), assetId: issue.assetId, timestamp: nowTS(), actor: 'Admin', action: 'Critical issue: asset flagged for immediate attention', relatedIssueId: issue.id });
      }
      return {
        ...s,
        issues: [...s.issues, issue],
        assets: assetPatched,
        history: [...s.history, ...newHistory],
        issueCounter: n + 1,
      };
    });
    return created;
  }, []);

  const updateIssue = useCallback((id, patch, actor = 'Admin') => {
    let error = null;
    setState(s => {
      const prev = s.issues.find(i => i.id === id);
      if (!prev) { error = 'Issue not found'; return s; }
      if (prev.status === 'Closed' && !patch._forceReopen) { error = 'Closed issue must be Reopened before editing.'; return s; }
      // Cost validation
      if (patch.cost !== undefined && patch.cost < 0) { error = 'Cost cannot be negative.'; return s; }

      const next = { ...prev, ...patch };
      delete next._forceReopen;
      const nextIssues = s.issues.map(i => i.id === id ? next : i);

      let nextAssets = s.assets;
      const events = [];

      if (patch.status && patch.status !== prev.status) {
        events.push(`Issue ${prev.issueNumber} status: ${prev.status} → ${patch.status}`);
        // Cascade to asset
        const asset = s.assets.find(a => a.id === prev.assetId);
        if (asset && asset.status !== 'Retired') {
          let newAssetStatus = asset.status;
          if (patch.status === 'Inspection Started') newAssetStatus = 'Under Inspection';
          else if (patch.status === 'Maintenance In Progress') newAssetStatus = 'Under Maintenance';
          else if (patch.status === 'Waiting for Parts') newAssetStatus = 'Under Maintenance';
          else if (patch.status === 'Resolved' || patch.status === 'Closed') newAssetStatus = 'Operational';
          else if (patch.status === 'Reopened') newAssetStatus = 'Issue Reported';
          if (newAssetStatus !== asset.status) {
            nextAssets = nextAssets.map(a => a.id === asset.id ? { ...a, status: newAssetStatus } : a);
            events.push(`Asset status auto-updated: ${asset.status} → ${newAssetStatus}`);
          }
        }
      }
      if (patch.assignedTechnicianId && patch.assignedTechnicianId !== prev.assignedTechnicianId) {
        const tech = s.technicians.find(t => t.id === patch.assignedTechnicianId);
        events.push(`Issue ${prev.issueNumber} assigned to ${tech?.name || 'technician'}`);
        if (!patch.status && prev.status === 'Reported') {
          const updatedIssue = { ...next, status: 'Assigned' };
          nextIssues.splice(nextIssues.findIndex(i => i.id === id), 1, updatedIssue);
        }
      }
      if (patch.maintenanceNotes && patch.maintenanceNotes !== prev.maintenanceNotes) {
        events.push(`Maintenance notes updated on ${prev.issueNumber}`);
      }

      const newHist = events.map(action => ({ id: uid(), assetId: prev.assetId, timestamp: nowTS(), actor, action, relatedIssueId: prev.id }));
      return { ...s, issues: nextIssues, assets: nextAssets, history: [...s.history, ...newHist] };
    });
    return error;
  }, []);

  const setIssueStatus = useCallback((id, newStatus, actor = 'Admin') => {
    return updateIssue(id, { status: newStatus, ...(newStatus === 'Reopened' ? { _forceReopen: true } : {}) }, actor);
  }, [updateIssue]);

  const markAssetOutOfService = useCallback((assetId, reason = 'Critical safety issue') => {
    setState(s => ({
      ...s,
      assets: s.assets.map(a => a.id === assetId ? { ...a, status: 'Out of Service' } : a),
      history: [...s.history, { id: uid(), assetId, timestamp: nowTS(), actor: 'Admin', action: `Asset set Out of Service — ${reason}`, relatedIssueId: null }]
    }));
  }, []);

  const value = useMemo(() => ({
    ...state, role, setRole, user, login, signup, logout,
    currentTechnicianId, setCurrentTechnicianId,
    route, setRoute,
    resetDemo, showToast, toast,
    addAsset, updateAsset, deleteAsset,
    addIssue, updateIssue, setIssueStatus, markAssetOutOfService,
    pushHistory,
  }), [state, role, user, login, signup, logout, currentTechnicianId, route, toast, resetDemo, showToast, addAsset, updateAsset, deleteAsset, addIssue, updateIssue, setIssueStatus, markAssetOutOfService, pushHistory]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
