const sourceConfig = {
  facebook: { label: 'פייסבוק', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  instagram: { label: 'אינסטגרם', color: 'bg-pink-100 text-pink-700 border-pink-200' },
  linkedin: { label: 'לינקדאין', color: 'bg-sky-100 text-sky-700 border-sky-200' },
  tiktok: { label: 'טיקטוק', color: 'bg-purple-100 text-purple-700 border-purple-200' },
  website: { label: 'אתר', color: 'bg-green-100 text-green-700 border-green-200' },
  manual: { label: 'ידני', color: 'bg-gray-100 text-gray-700 border-gray-200' },
  other: { label: 'אחר', color: 'bg-orange-100 text-orange-700 border-orange-200' },
};

export default function LeadSourceBadge({ source }) {
  const config = sourceConfig[source] || sourceConfig.other;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.color}`}>
      {config.label}
    </span>
  );
}