// --- Lenders ---
export const lenders = [
  { id: 'l1', name: 'Ally Financial', contact: 'dispatch@ally.com' },
  { id: 'l2', name: 'Capital One Auto', contact: 'recovery@capitalone.com' },
  { id: 'l3', name: 'TD Auto Finance', contact: 'collateral@td.com' },
  { id: 'l4', name: 'Wells Fargo Dealer Services', contact: 'repos@wellsfargo.com' },
  { id: 'l5', name: 'Westlake Financial', contact: 'assignments@westlake.com' },
  { id: 'l6', name: 'Regional Finance', contact: 'recovery@regionalfinance.com' },
];

// --- Agents ---
export const agents = [
  { id: 'a1', name: 'Jake Martinez', phone: '(940) 555-0112', region: 'Dallas / Fort Worth', status: 'in_field', avatar: 'JM', recoveryRate: 91 },
  { id: 'a2', name: 'Mike Thompson', phone: '(713) 555-0198', region: 'Houston', status: 'in_field', avatar: 'MT', recoveryRate: 87 },
  { id: 'a3', name: 'Sarah Chen', phone: '(512) 555-0234', region: 'Austin / San Antonio', status: 'available', avatar: 'SC', recoveryRate: 93 },
  { id: 'a4', name: 'Carlos Ruiz', phone: '(915) 555-0167', region: 'El Paso / West TX', status: 'in_field', avatar: 'CR', recoveryRate: 85 },
  { id: 'a5', name: 'Amy Walker', phone: '(806) 555-0145', region: 'Lubbock / Amarillo', status: 'off_duty', avatar: 'AW', recoveryRate: 89 },
  { id: 'a6', name: 'Derek Johnson', phone: '(361) 555-0178', region: 'Corpus Christi / Valley', status: 'in_field', avatar: 'DJ', recoveryRate: 82 },
];

// --- Assets ---
const assets = [
  { type: 'Motorcycle', year: 2022, make: 'Harley-Davidson', model: 'Sportster S', value: 14500 },
  { type: 'Motorcycle', year: 2021, make: 'Harley-Davidson', model: 'Road King', value: 21000 },
  { type: 'Motorcycle', year: 2023, make: 'Harley-Davidson', model: 'Fat Boy 114', value: 22500 },
  { type: 'Motorcycle', year: 2020, make: 'Honda', model: 'Gold Wing', value: 28000 },
  { type: 'Motorcycle', year: 2023, make: 'Kawasaki', model: 'Ninja ZX-10R', value: 17500 },
  { type: 'Motorcycle', year: 2022, make: 'Indian', model: 'Scout Bobber', value: 12800 },
  { type: 'Motorcycle', year: 2019, make: 'Harley-Davidson', model: 'Street Glide', value: 19500 },
  { type: 'Motorcycle', year: 2024, make: 'Yamaha', model: 'MT-09', value: 10200 },
  { type: 'ATV', year: 2023, make: 'Polaris', model: 'RZR XP 1000', value: 22000 },
  { type: 'ATV', year: 2022, make: 'Can-Am', model: 'Outlander 850', value: 12500 },
  { type: 'ATV', year: 2021, make: 'Yamaha', model: 'Grizzly 700', value: 10500 },
  { type: 'Boat', year: 2022, make: 'Bass Tracker', model: 'Classic XL', value: 18900 },
  { type: 'Boat', year: 2021, make: 'Ranger', model: 'Z520L', value: 65000 },
  { type: 'Boat', year: 2020, make: 'Nitro', model: 'Z21', value: 45000 },
  { type: 'RV', year: 2023, make: 'Jayco', model: 'Jay Flight 264BH', value: 35000 },
  { type: 'RV', year: 2022, make: 'Forest River', model: 'Rockwood 2706WS', value: 42000 },
  { type: 'Equipment', year: 2020, make: 'John Deere', model: '5075E Tractor', value: 38000 },
  { type: 'Equipment', year: 2021, make: 'Bobcat', model: 'S770 Skid Steer', value: 55000 },
  { type: 'Equipment', year: 2019, make: 'CAT', model: '308 Excavator', value: 95000 },
];

// --- Texas cities with approximate positions (% from top-left of TX SVG) ---
const texasCities = [
  { city: 'Dallas', x: 62, y: 28 },
  { city: 'Fort Worth', x: 58, y: 29 },
  { city: 'Houston', x: 68, y: 55 },
  { city: 'San Antonio', x: 52, y: 58 },
  { city: 'Austin', x: 55, y: 50 },
  { city: 'El Paso', x: 5, y: 38 },
  { city: 'Lubbock', x: 32, y: 18 },
  { city: 'Amarillo', x: 30, y: 6 },
  { city: 'Corpus Christi', x: 55, y: 72 },
  { city: 'McAllen', x: 48, y: 82 },
  { city: 'Waco', x: 58, y: 38 },
  { city: 'Midland', x: 24, y: 30 },
  { city: 'Tyler', x: 72, y: 28 },
  { city: 'Abilene', x: 42, y: 27 },
  { city: 'Beaumont', x: 78, y: 50 },
  { city: 'Laredo', x: 40, y: 72 },
  { city: 'Wichita Falls', x: 52, y: 12 },
  { city: 'College Station', x: 63, y: 45 },
  { city: 'Odessa', x: 22, y: 32 },
  { city: 'Temple', x: 56, y: 42 },
];

const debtorNames = [
  'James R. Mitchell', 'Robert L. Garcia', 'Maria S. Hernandez', 'David A. Johnson',
  'Jennifer K. Williams', 'Michael T. Davis', 'Linda M. Martinez', 'Christopher J. Brown',
  'Patricia A. Wilson', 'Daniel R. Lopez', 'Barbara J. Anderson', 'Matthew S. Taylor',
  'Susan L. Thomas', 'Anthony R. Jackson', 'Jessica M. White', 'Mark A. Harris',
  'Karen L. Martin', 'Steven J. Thompson', 'Nancy R. Robinson', 'Paul M. Clark',
  'Betty S. Lewis', 'Kevin A. Walker', 'Dorothy R. Hall', 'Brian J. Allen',
];

const statuses = ['assigned', 'located', 'attempt_scheduled', 'recovered', 'in_storage', 'delivered'];

function randomVIN() {
  const chars = 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789';
  let vin = '';
  for (let i = 0; i < 17; i++) vin += chars[Math.floor(Math.random() * chars.length)];
  return vin;
}

function randomDate(daysBack, daysRange = 0) {
  const d = new Date();
  d.setDate(d.getDate() - daysBack + Math.floor(Math.random() * (daysRange + 1)));
  return d.toISOString();
}

function buildTimeline(status, createdDate) {
  const timeline = [{ status: 'assigned', date: createdDate, note: 'Assignment received from lender' }];
  const idx = statuses.indexOf(status);
  const notes = {
    located: 'Asset located at debtor residence',
    attempt_scheduled: 'Recovery attempt scheduled',
    recovered: 'Asset successfully recovered',
    in_storage: 'Asset transported to secure storage',
    delivered: 'Asset delivered to lender auction facility',
  };
  for (let i = 1; i <= idx; i++) {
    const d = new Date(createdDate);
    d.setDate(d.getDate() + i * 2 + Math.floor(Math.random() * 3));
    timeline.push({ status: statuses[i], date: d.toISOString(), note: notes[statuses[i]] });
  }
  return timeline;
}

// --- Generate assignments ---
export function generateAssignments(count = 24) {
  const assignments = [];
  for (let i = 0; i < count; i++) {
    const asset = assets[i % assets.length];
    const location = texasCities[i % texasCities.length];
    const lender = lenders[i % lenders.length];
    const agent = agents[i % agents.length];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const created = randomDate(30, 25);
    const caseNum = `LRG-2026-${String(1001 + i).padStart(4, '0')}`;

    assignments.push({
      id: `asgn-${i + 1}`,
      caseNumber: caseNum,
      vin: randomVIN(),
      asset: { ...asset },
      debtor: {
        name: debtorNames[i % debtorNames.length],
        city: location.city,
        address: `${1000 + Math.floor(Math.random() * 9000)} ${['Oak', 'Elm', 'Main', 'Cedar', 'Pine', 'Maple'][i % 6]} St`,
        phone: '(' + String(200 + Math.floor(Math.random() * 800)) + ') 555-' + String(1000 + Math.floor(Math.random() * 9000)),
      },
      location,
      lender,
      lenderRef: `${lender.name.substring(0, 3).toUpperCase()}-${100000 + Math.floor(Math.random() * 900000)}`,
      agent,
      status,
      priority: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low',
      daysInStage: Math.floor(Math.random() * 14) + 1,
      createdAt: created,
      timeline: buildTimeline(status, created),
      notes: [
        'Debtor contacted — did not respond',
        'Neighbor confirms vehicle parked in garage at night',
        'Skip trace shows secondary address on file',
        'Gate code obtained from property manager',
        'Vehicle spotted at workplace during day shift',
      ][i % 5],
    });
  }
  return assignments;
}

// --- Monthly trend data ---
export function getMonthlyTrend() {
  const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
  return months.map((m) => ({
    month: m,
    assigned: 30 + Math.floor(Math.random() * 25),
    recovered: 25 + Math.floor(Math.random() * 20),
    delivered: 20 + Math.floor(Math.random() * 18),
  }));
}

// --- KPI stats ---
export function getKpiStats(assignments) {
  const recovered = assignments.filter((a) => ['recovered', 'in_storage', 'delivered'].includes(a.status)).length;
  const inField = agents.filter((a) => a.status === 'in_field').length;
  const pending = assignments.filter((a) => a.status === 'in_storage').length;
  return {
    activeCases: assignments.filter((a) => !['delivered'].includes(a.status)).length,
    recoveredMonth: recovered,
    recoveryRate: Math.round((recovered / Math.max(assignments.length, 1)) * 100),
    avgDays: 4.2,
    agentsInField: inField,
    pendingDelivery: pending,
  };
}

// --- Asset type breakdown ---
export function getAssetBreakdown(assignments) {
  const counts = {};
  assignments.forEach((a) => {
    counts[a.asset.type] = (counts[a.asset.type] || 0) + 1;
  });
  return Object.entries(counts).map(([type, count]) => ({ type, count }));
}

// --- Status breakdown ---
export function getStatusBreakdown(assignments) {
  const counts = {};
  statuses.forEach((s) => (counts[s] = 0));
  assignments.forEach((a) => {
    counts[a.status] = (counts[a.status] || 0) + 1;
  });
  return counts;
}

// --- Lender stats ---
export function getLenderStats(assignments) {
  return lenders.map((l) => {
    const cases = assignments.filter((a) => a.lender.id === l.id);
    const rec = cases.filter((a) => ['recovered', 'in_storage', 'delivered'].includes(a.status)).length;
    return {
      ...l,
      totalCases: cases.length,
      recovered: rec,
      recoveryRate: cases.length > 0 ? Math.round((rec / cases.length) * 100) : 0,
      avgDays: (3 + Math.random() * 4).toFixed(1),
    };
  });
}

// --- Status labels & colors ---
export const STATUS_CONFIG = {
  assigned: { label: 'Assigned', color: 'bg-blue-100 text-blue-700', dot: 'bg-blue-500' },
  located: { label: 'Located', color: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500' },
  attempt_scheduled: { label: 'Attempt Scheduled', color: 'bg-orange-100 text-orange-700', dot: 'bg-orange-500' },
  recovered: { label: 'Recovered', color: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
  in_storage: { label: 'In Storage', color: 'bg-purple-100 text-purple-700', dot: 'bg-purple-500' },
  delivered: { label: 'Delivered', color: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-500' },
};

export const PRIORITY_CONFIG = {
  high: { label: 'High', color: 'bg-red-100 text-red-700' },
  medium: { label: 'Medium', color: 'bg-yellow-100 text-yellow-700' },
  low: { label: 'Low', color: 'bg-slate-100 text-slate-600' },
};

export const AGENT_STATUS = {
  in_field: { label: 'In Field', color: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
  available: { label: 'Available', color: 'bg-blue-100 text-blue-700', dot: 'bg-blue-500' },
  off_duty: { label: 'Off Duty', color: 'bg-slate-100 text-slate-500', dot: 'bg-slate-400' },
};
