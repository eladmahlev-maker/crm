import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Mail, Plus, Check } from 'lucide-react';
import { Label } from '@/components/ui/label';

/**
 * Multi-select for mailing lists.
 * Props:
 *   value: array of mailing list IDs
 *   onChange: (ids[]) => void
 *   label: optional label
 *   helpText: optional helper text below label
 */
export default function MailingListSelector({ value = [], onChange, label = 'רשימות תפוצה', helpText }) {
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const l = await base44.entities.MailingList.list('-created_date');
    setLists(l);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const toggle = (id) => {
    const set = new Set(value);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    onChange(Array.from(set));
  };

  const createQuick = async () => {
    const name = window.prompt('שם רשימה חדשה:');
    if (!name?.trim()) return;
    const created = await base44.entities.MailingList.create({ name: name.trim(), color: '#6366f1' });
    await load();
    onChange([...(value || []), created.id]);
  };

  return (
    <div>
      {label && <Label className="text-xs text-muted-foreground mb-1.5 block">{label}</Label>}
      {helpText && <p className="text-[11px] text-muted-foreground mb-2">{helpText}</p>}

      {loading ? (
        <div className="text-xs text-muted-foreground py-2">טוען רשימות...</div>
      ) : lists.length === 0 ? (
        <div className="border border-dashed border-border rounded-lg p-4 text-center">
          <Mail className="w-6 h-6 mx-auto text-muted-foreground/40 mb-2" />
          <p className="text-xs text-muted-foreground mb-2">אין עדיין רשימות תפוצה</p>
          <button
            onClick={createQuick}
            className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
          >
            <Plus className="w-3 h-3" /> צור רשימה ראשונה
          </button>
        </div>
      ) : (
        <div className="space-y-1.5 max-h-48 overflow-y-auto border border-border rounded-lg p-2 bg-muted/10">
          {lists.map(list => {
            const selected = (value || []).includes(list.id);
            return (
              <button
                key={list.id}
                type="button"
                onClick={() => toggle(list.id)}
                className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-right transition-all ${
                  selected ? 'bg-primary/10 border border-primary/30' : 'hover:bg-muted border border-transparent'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded flex items-center justify-center flex-shrink-0 transition-all ${
                    selected ? 'bg-primary' : 'border border-border bg-card'
                  }`}
                >
                  {selected && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                </div>
                <div
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ background: list.color || '#6366f1' }}
                />
                <span className="text-sm text-foreground flex-1 truncate">{list.name}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={createQuick}
            className="w-full flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium text-primary hover:bg-primary/5 transition-all"
          >
            <Plus className="w-3.5 h-3.5" /> רשימה חדשה
          </button>
        </div>
      )}
    </div>
  );
}