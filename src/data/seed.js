import { uid, todayISO, nowTS } from '../utils/helpers.js';

const daysFromNow = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

export function buildSeed() {
  const assets = [
    { id: uid(), code: 'AST-PRJ-001', name: 'Classroom Projector 01', category: 'IT/Electronics', location: 'Main Building — Room 201', currentCondition: 'Good', status: 'Operational', lastServiceDate: daysFromNow(-45), nextServiceDate: daysFromNow(45) },
    { id: uid(), code: 'AST-AC-003', name: 'Lab AC 03', category: 'HVAC', location: 'Science Block — Chemistry Lab', currentCondition: 'Fair', status: 'Issue Reported', lastServiceDate: daysFromNow(-90), nextServiceDate: daysFromNow(10) },
    { id: uid(), code: 'AST-VNT-002', name: 'Hospital Ventilator 02', category: 'Medical Equipment', location: 'ICU — Bed 4', currentCondition: 'Excellent', status: 'Operational', lastServiceDate: daysFromNow(-15), nextServiceDate: daysFromNow(75) },
    { id: uid(), code: 'AST-GEN-004', name: 'Backup Generator 01', category: 'Electrical', location: 'Utility Yard — North Side', currentCondition: 'Good', status: 'Under Maintenance', lastServiceDate: daysFromNow(-120), nextServiceDate: daysFromNow(30) },
    { id: uid(), code: 'AST-ELV-005', name: 'Service Elevator A', category: 'Mechanical', location: 'Admin Tower — Ground Floor', currentCondition: 'Fair', status: 'Operational', lastServiceDate: daysFromNow(-30), nextServiceDate: daysFromNow(60) },
    { id: uid(), code: 'AST-PMP-006', name: 'Water Pump 02', category: 'Plumbing', location: 'Basement — Pump Room', currentCondition: 'Poor', status: 'Out of Service', lastServiceDate: daysFromNow(-200), nextServiceDate: daysFromNow(-5) },
  ];

  const technicians = [
    { id: uid(), name: 'Ayesha Khan', specialty: 'HVAC & Plumbing' },
    { id: uid(), name: 'Daniel Reyes', specialty: 'Electrical & Generators' },
    { id: uid(), name: 'Priya Menon', specialty: 'Medical Equipment' },
    { id: uid(), name: 'Marcus Feng', specialty: 'IT & Electronics' },
  ];

  const issues = [
    {
      id: uid(),
      issueNumber: 'ISS-1001',
      assetId: assets[1].id,
      title: 'AC leaking water and weak cooling',
      description: 'The AC is leaking water on the floor, making a rattling noise, and cooling is very weak.',
      priority: 'High',
      category: 'HVAC',
      reporterName: 'Lab Assistant',
      reporterContact: 'lab@example.org',
      status: 'Assigned',
      aiSuggested: true,
      userEdited: false,
      maintenanceNotes: '',
      partsReplaced: '',
      cost: 0,
      resolutionDate: null,
      assignedTechnicianId: technicians[0].id,
      createdAt: nowTS(),
    },
    {
      id: uid(),
      issueNumber: 'ISS-1002',
      assetId: assets[5].id,
      title: 'Water pump not starting',
      description: 'Pump does not start when switched on. Circuit breaker trips intermittently.',
      priority: 'Critical',
      category: 'Electrical',
      reporterName: 'Facilities Officer',
      reporterContact: 'facilities@example.org',
      status: 'Maintenance In Progress',
      aiSuggested: true,
      userEdited: true,
      maintenanceNotes: 'Inspected control panel. Contactor coil burned out. Ordering replacement.',
      partsReplaced: '',
      cost: 0,
      resolutionDate: null,
      assignedTechnicianId: technicians[1].id,
      createdAt: nowTS(),
    },
  ];

  const history = [
    { id: uid(), assetId: assets[1].id, timestamp: nowTS(), actor: 'Public', action: 'Issue reported: AC leaking water and weak cooling', relatedIssueId: issues[0].id },
    { id: uid(), assetId: assets[1].id, timestamp: nowTS(), actor: 'Admin', action: 'Issue assigned to technician Ayesha Khan', relatedIssueId: issues[0].id },
    { id: uid(), assetId: assets[5].id, timestamp: nowTS(), actor: 'Public', action: 'Issue reported: Water pump not starting', relatedIssueId: issues[1].id },
    { id: uid(), assetId: assets[5].id, timestamp: nowTS(), actor: 'Admin', action: 'Asset status changed to Out of Service (critical safety)', relatedIssueId: issues[1].id },
    { id: uid(), assetId: assets[5].id, timestamp: nowTS(), actor: 'Technician', action: 'Maintenance started by Daniel Reyes', relatedIssueId: issues[1].id },
  ];

  return {
    assets,
    issues,
    history,
    technicians,
    orgName: 'MaintainIQ Demo Facility',
    issueCounter: 1003,
  };
}
