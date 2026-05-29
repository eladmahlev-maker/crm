import { FIELD_TYPES } from '@/lib/formFieldTypes';

// Sidebar showing draggable/clickable field types to add to the form
export default function FieldTypePicker({ onAdd }) {
  const grouped = FIELD_TYPES.reduce((acc, t) => {
    acc[t.category] = acc[t.category] || [];
    acc[t.category].push(t);
    return acc;
  }, {});

  const categoryLabels = {
    basic: 'שדות בסיסיים',
    choice: 'שדות בחירה',
    media: 'מדיה וקבצים',
  };

  return (
    <div className="p-3 space-y-4" dir="rtl">
      {Object.entries(grouped).map(([cat, types]) => (
        <div key={cat}>
          <h4 className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider mb-2 px-1">
            {categoryLabels[cat]}
          </h4>
          <div className="grid grid-cols-2 gap-1.5">
            {types.map(t => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => onAdd(t.id)}
                  className="flex flex-col items-center gap-1 p-2.5 rounded-lg border border-border bg-card hover:border-primary hover:bg-primary/5 transition-all text-center"
                >
                  <Icon className="w-4 h-4 text-primary" />
                  <span className="text-[11px] font-medium leading-tight">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}