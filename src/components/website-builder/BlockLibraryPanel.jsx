import { useState } from 'react';
import { BLOCK_CATEGORIES, BLOCK_TEMPLATES } from './block-templates/index.js';
import { Plus, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function BlockLibraryPanel({ onAddBlock }) {
  const [activeCategory, setActiveCategory] = useState('hero');
  const [search, setSearch] = useState('');

  const filtered = BLOCK_TEMPLATES.filter(t => {
    const matchCat = t.category === activeCategory;
    const matchSearch = !search || t.label.includes(search);
    return matchCat && matchSearch;
  });

  return (
    <div className="flex flex-col h-full" dir="rtl">
      {/* Search */}
      <div className="px-3 pb-3">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="חפש בלוק..."
            className="h-8 text-xs pr-8"
          />
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Category list */}
        <div className="w-28 border-l border-border overflow-y-auto shrink-0 bg-muted/20">
          {BLOCK_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setSearch(''); }}
              className={`w-full text-right px-2.5 py-2 text-xs transition-colors border-b border-border/40 ${
                activeCategory === cat.id
                  ? 'bg-primary/10 text-primary font-semibold'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Templates grid */}
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {filtered.length === 0 && (
            <div className="text-center py-6 text-xs text-muted-foreground">לא נמצאו בלוקים</div>
          )}
          {filtered.map(template => (
            <button
              key={template.id}
              onClick={() => onAddBlock({ ...template.defaultData, id: `${template.id}_${Date.now()}`, templateId: template.id })}
              className="w-full group border border-border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-md transition-all bg-card text-right"
            >
              {/* Preview thumbnail */}
              <div className="h-20 bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center text-3xl border-b border-border/50 group-hover:from-primary/5 group-hover:to-primary/10 transition-colors">
                {template.thumbnail}
              </div>
              <div className="px-2.5 py-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-foreground">{template.label}</span>
                <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Plus className="w-3 h-3" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}