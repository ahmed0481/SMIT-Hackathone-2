export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

export const todayISO = () => new Date().toISOString().slice(0, 10);

export const nowTS = () => new Date().toISOString();

export const fmtDate = (iso) => {
  if (!iso) return '—';
  try { return new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }); }
  catch { return iso; }
};

export const fmtDateTime = (iso) => {
  if (!iso) return '—';
  try { return new Date(iso).toLocaleString(undefined, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); }
  catch { return iso; }
};

export const publicUrlFor = (code) => `${window.location.origin}${window.location.pathname}#/public/${encodeURIComponent(code)}`;

export const qrImageUrl = (data, size = 200) => `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(data)}`;

export const ASSET_STATUSES = ['Operational', 'Issue Reported', 'Under Inspection', 'Under Maintenance', 'Out of Service', 'Retired'];
export const ISSUE_STATUSES = ['Reported', 'Assigned', 'Inspection Started', 'Maintenance In Progress', 'Waiting for Parts', 'Resolved', 'Closed', 'Reopened'];
export const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];
export const CATEGORIES = ['Electrical', 'Mechanical', 'HVAC', 'Plumbing', 'IT/Electronics', 'Medical Equipment', 'Structural', 'Safety', 'General'];

export const assetStatusColor = (s) => ({
  'Operational': 'bg-emerald-100 text-emerald-800 border border-emerald-200',
  'Issue Reported': 'bg-amber-100 text-amber-800 border border-amber-200',
  'Under Inspection': 'bg-sky-100 text-sky-800 border border-sky-200',
  'Under Maintenance': 'bg-indigo-100 text-indigo-800 border border-indigo-200',
  'Out of Service': 'bg-rose-100 text-rose-800 border border-rose-200',
  'Retired': 'bg-slate-200 text-slate-700 border border-slate-300',
}[s] || 'bg-slate-100 text-slate-700');

export const issueStatusColor = (s) => ({
  'Reported': 'bg-amber-100 text-amber-800 border border-amber-200',
  'Assigned': 'bg-blue-100 text-blue-800 border border-blue-200',
  'Inspection Started': 'bg-sky-100 text-sky-800 border border-sky-200',
  'Maintenance In Progress': 'bg-indigo-100 text-indigo-800 border border-indigo-200',
  'Waiting for Parts': 'bg-purple-100 text-purple-800 border border-purple-200',
  'Resolved': 'bg-emerald-100 text-emerald-800 border border-emerald-200',
  'Closed': 'bg-slate-200 text-slate-700 border border-slate-300',
  'Reopened': 'bg-rose-100 text-rose-800 border border-rose-200',
}[s] || 'bg-slate-100 text-slate-700');

export const priorityColor = (p) => ({
  'Low': 'bg-slate-100 text-slate-700 border border-slate-200',
  'Medium': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
  'High': 'bg-orange-100 text-orange-800 border border-orange-200',
  'Critical': 'bg-rose-600 text-white border border-rose-700 animate-pulse',
}[p] || 'bg-slate-100 text-slate-700');

const CRITICAL_KEYWORDS = ['fire', 'smoke', 'spark', 'shock', 'electrocut', 'wiring', 'exposed wire', 'burning', 'gas leak', 'explod', 'flood', 'chemical', 'burn'];

export function detectHazard(text) {
  const lc = (text || '').toLowerCase();
  return CRITICAL_KEYWORDS.some(k => lc.includes(k));
}

// Simulated AI Triage
export function runAITriage(text, category = null) {
  return new Promise((resolve, reject) => {
    const delay = 1400 + Math.random() * 800;
    setTimeout(() => {
      // 5% simulated failure
      if (Math.random() < 0.05) return reject(new Error('AI service unavailable'));
      const lc = (text || '').toLowerCase();
      const hazard = detectHazard(lc);
      let inferredCat = category || 'General';
      if (/ac|cool|hvac|heater|thermostat|temperature/.test(lc)) inferredCat = 'HVAC';
      else if (/leak|pipe|water|drip|drain/.test(lc)) inferredCat = 'Plumbing';
      else if (/wire|electric|power|voltage|shock|spark|fire/.test(lc)) inferredCat = 'Electrical';
      else if (/computer|screen|monitor|network|projector|display/.test(lc)) inferredCat = 'IT/Electronics';
      else if (/ventilator|monitor|medical|oxygen|pump|infusion/.test(lc)) inferredCat = 'Medical Equipment';
      else if (/noise|vibrat|belt|motor|gear|bearing/.test(lc)) inferredCat = 'Mechanical';

      let priority = 'Medium';
      if (hazard || /critical|urgent|emergency|patient|surgery|dangerous/.test(lc)) priority = 'Critical';
      else if (/broken|not working|failed|dead|stopped/.test(lc)) priority = 'High';
      else if (/slow|weak|noise|minor|slight/.test(lc)) priority = 'Low';

      const firstSentence = (text || '').split(/[.!?\n]/)[0].trim();
      const title = firstSentence ? firstSentence.slice(0, 70) : 'Reported issue';

      const causes = [];
      if (inferredCat === 'HVAC') causes.push('Clogged air filter or drain line', 'Low refrigerant / gas', 'Faulty compressor or fan motor');
      else if (inferredCat === 'Plumbing') causes.push('Worn seal or gasket', 'Blocked drain', 'Pipe joint leakage');
      else if (inferredCat === 'Electrical') causes.push('Loose connection', 'Overloaded circuit', 'Faulty component or breaker');
      else if (inferredCat === 'IT/Electronics') causes.push('Cable/connector fault', 'Firmware or driver issue', 'Overheating / dust buildup');
      else if (inferredCat === 'Medical Equipment') causes.push('Sensor calibration drift', 'Battery / power module fault', 'Filter or tubing blockage');
      else if (inferredCat === 'Mechanical') causes.push('Worn bearing or belt', 'Loose mounting', 'Insufficient lubrication');
      else causes.push('Wear and tear', 'Improper use', 'Environmental factor');

      const checks = [];
      if (hazard) {
        checks.push('⚠️ SAFETY FIRST: Turn off power at the main breaker before approaching the asset.');
        checks.push('Evacuate the immediate area and secure it from other users.');
        checks.push('DO NOT attempt DIY repair. Hire a qualified licensed professional immediately.');
        checks.push('Notify facilities/safety officer and log the incident.');
      } else {
        checks.push('Visually inspect the asset for obvious damage or leaks.');
        checks.push('Confirm the asset is receiving power and its indicators are normal.');
        if (inferredCat === 'HVAC') checks.push('Check air filter cleanliness and drain pan.');
        if (inferredCat === 'Plumbing') checks.push('Place a container under the leak and shut supply valve.');
        if (inferredCat === 'IT/Electronics') checks.push('Reseat cables and try a safe restart.');
        checks.push('Record model/serial and photograph the fault before intervention.');
      }

      resolve({
        title,
        category: inferredCat,
        priority,
        causes,
        checks,
        hazard,
      });
    }, delay);
  });
}
