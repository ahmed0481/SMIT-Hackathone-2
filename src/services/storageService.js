// LocalStorage service for persistence
const KEYS = {
  ASSETS: 'maintainiq_assets',
  ISSUES: 'maintainiq_issues',
  HISTORY: 'maintainiq_history',
  MAINTENANCE: 'maintainiq_maintenance',
  AUTH: 'maintainiq_auth',
  USERS: 'maintainiq_users',
};

export const storageService = {
  get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch {
      console.error(`Error reading ${key} from localStorage`);
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      console.error(`Error writing ${key} to localStorage`);
    }
  },

  remove(key) {
    localStorage.removeItem(key);
  },

  clearAll() {
    Object.values(KEYS).forEach((key) => localStorage.removeItem(key));
  },

  // Assets
  getAssets() {
    return this.get(KEYS.ASSETS) || [];
  },
  setAssets(assets) {
    this.set(KEYS.ASSETS, assets);
  },

  // Issues
  getIssues() {
    return this.get(KEYS.ISSUES) || [];
  },
  setIssues(issues) {
    this.set(KEYS.ISSUES, issues);
  },

  // History
  getHistory() {
    return this.get(KEYS.HISTORY) || [];
  },
  setHistory(history) {
    this.set(KEYS.HISTORY, history);
  },

  // Maintenance
  getMaintenance() {
    return this.get(KEYS.MAINTENANCE) || [];
  },
  setMaintenance(maintenance) {
    this.set(KEYS.MAINTENANCE, maintenance);
  },

  // Auth
  getAuth() {
    return this.get(KEYS.AUTH) || null;
  },
  setAuth(user) {
    this.set(KEYS.AUTH, user);
  },
  removeAuth() {
    this.remove(KEYS.AUTH);
  },

  // Users (Registered public users)
  getUsers() {
    return this.get(KEYS.USERS) || [];
  },
  setUsers(users) {
    this.set(KEYS.USERS, users);
  },
};

export { KEYS };
