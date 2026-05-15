const colorMap = {
  blue: 'bg-blue-100 text-blue-700 border-blue-200',
  yellow: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  purple: 'bg-purple-100 text-purple-700 border-purple-200',
  green: 'bg-green-100 text-green-700 border-green-200',
  red: 'bg-red-100 text-red-700 border-red-200',
  gray: 'bg-gray-100 text-gray-700 border-gray-200',
  orange: 'bg-orange-100 text-orange-700 border-orange-200',
  pink: 'bg-pink-100 text-pink-700 border-pink-200',
};

// Fallback for legacy statuses (before custom statuses entity)
const legacyConfig = {
  new: { label: 'חדש', color: 'blue' },
  in_progress: { label: 'בטיפול', color: 'yellow' },
  qualified: { label: 'מתאים', color: 'purple' },
  closed_won: { label: 'סגור ✓', color: 'green' },
  closed_lost: { label: 'אבד', color: 'red' },
};

export default function LeadStatusBadge({ status, statuses = [] }) {
  // Try to find in custom statuses first
  const custom = statuses.find(s => s.value === status);
  let label, color;

  if (custom) {
    label = custom.label;
    color = custom.color || 'blue';
  } else if (legacyConfig[status]) {
    label = legacyConfig[status].label;
    color = legacyConfig[status].color;
  } else {
    label = status || 'חדש';
    color = 'blue';
  }

  const colorClass = colorMap[color] || colorMap.blue;

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClass}`}>
      {label}
    </span>
  );
}