const statusConfig = {
  new: { label: 'חדש', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  in_progress: { label: 'בטיפול', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  qualified: { label: 'מתאים', color: 'bg-purple-100 text-purple-700 border-purple-200' },
  closed_won: { label: 'סגור ✓', color: 'bg-green-100 text-green-700 border-green-200' },
  closed_lost: { label: 'אבד', color: 'bg-red-100 text-red-700 border-red-200' },
};

export default function LeadStatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.new;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.color}`}>
      {config.label}
    </span>
  );
}