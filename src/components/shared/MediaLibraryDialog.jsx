import { useState, useEffect, useRef } from 'react';
import { base44 } from '@/api/base44Client';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Upload, Search, Trash2, Check, Loader2, ImagePlus } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

/**
 * MediaLibraryDialog
 * Reusable dialog for picking an image from the user's media library.
 * Supports uploading new images, searching, and deleting old ones.
 *
 * Props:
 *   open, onOpenChange — dialog state
 *   onSelect(url)      — called with picked image URL
 */
export default function MediaLibraryDialog({ open, onOpenChange, onSelect }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState('');
  const fileRef = useRef(null);
  const { toast } = useToast();

  useEffect(() => {
    if (open) load();
  }, [open]);

  const load = async () => {
    setLoading(true);
    const list = await base44.entities.MediaItem.list('-created_date', 200);
    setItems(list || []);
    setLoading(false);
  };

  const handleUpload = async (file) => {
    if (!file) return;
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    await base44.entities.MediaItem.create({
      name: file.name,
      url: file_url,
      type: file.type?.startsWith('video') ? 'video' : 'image',
      size: file.size,
    });
    await load();
    setUploading(false);
    toast({ title: 'התמונה הועלתה לספרייה' });
  };

  const remove = async (id, e) => {
    e.stopPropagation();
    if (!confirm('למחוק את הפריט מהספרייה?')) return;
    await base44.entities.MediaItem.delete(id);
    setItems(items.filter(i => i.id !== id));
  };

  const pick = (url) => {
    onSelect?.(url);
    onOpenChange(false);
  };

  const filtered = search
    ? items.filter(i => (i.name || '').toLowerCase().includes(search.toLowerCase()))
    : items;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[85vh] flex flex-col" dir="rtl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ImagePlus className="w-5 h-5" />
            ספריית מדיה
          </DialogTitle>
        </DialogHeader>

        {/* Toolbar */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="חיפוש..."
              className="pr-8 h-9"
            />
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={e => handleUpload(e.target.files?.[0])}
          />
          <Button
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="gap-2 text-white"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
          >
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            {uploading ? 'מעלה...' : 'העלה תמונה'}
          </Button>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto -mx-1 px-1">
          {loading ? (
            <div className="flex items-center justify-center h-48">
              <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mb-3">
                <ImagePlus className="w-7 h-7 text-muted-foreground" />
              </div>
              <p className="font-semibold text-foreground">הספרייה ריקה</p>
              <p className="text-sm text-muted-foreground mt-1 mb-4">העלה תמונה ראשונה כדי להתחיל</p>
              <Button
                onClick={() => fileRef.current?.click()}
                size="sm"
                className="gap-2 text-white"
                style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
              >
                <Upload className="w-4 h-4" />
                העלה תמונה
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pb-2">
              {filtered.map(item => (
                <button
                  key={item.id}
                  onClick={() => pick(item.url)}
                  className="group relative aspect-square rounded-xl overflow-hidden border-2 border-border hover:border-primary transition-all bg-muted/30"
                >
                  <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-white scale-0 group-hover:scale-100 transition-transform flex items-center justify-center">
                      <Check className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <button
                    onClick={(e) => remove(item.id, e)}
                    className="absolute top-1.5 left-1.5 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-red-500 transition-all"
                    title="מחק"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                    <p className="text-[10px] text-white truncate font-medium">{item.name}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}