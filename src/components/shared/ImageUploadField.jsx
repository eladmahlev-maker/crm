import { useState, useRef } from 'react';
import { base44 } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, ImagePlus, X, Loader2, Link as LinkIcon } from 'lucide-react';
import MediaLibraryDialog from './MediaLibraryDialog';
import { useToast } from '@/components/ui/use-toast';

/**
 * ImageUploadField
 * Combined image input: paste URL, upload file, or pick from media library.
 *
 * Props:
 *   label   — field label
 *   value   — current image URL
 *   onChange(url)
 */
export default function ImageUploadField({ label = 'תמונה', value = '', onChange }) {
  const [uploading, setUploading] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const fileRef = useRef(null);
  const { toast } = useToast();

  const handleUpload = async (file) => {
    if (!file) return;
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    // Save to media library so it's reusable
    await base44.entities.MediaItem.create({
      name: file.name,
      url: file_url,
      type: 'image',
      size: file.size,
    });
    onChange(file_url);
    setUploading(false);
    toast({ title: 'התמונה הועלתה ונשמרה בספרייה' });
  };

  return (
    <div>
      <Label className="text-xs text-muted-foreground mb-1.5 block">{label}</Label>

      {/* Preview */}
      {value ? (
        <div className="relative group rounded-xl overflow-hidden border border-border bg-muted/30 mb-2">
          <img src={value} alt="preview" className="w-full h-28 object-cover" />
          <button
            onClick={() => onChange('')}
            className="absolute top-1.5 left-1.5 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-red-500 transition-all"
            title="הסר"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : null}

      {/* Action buttons */}
      <div className="grid grid-cols-3 gap-1.5">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={e => handleUpload(e.target.files?.[0])}
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="flex flex-col items-center gap-1 p-2 rounded-lg border border-border bg-muted/40 hover:bg-muted hover:border-primary/50 transition-all text-[10px] font-semibold text-foreground"
        >
          {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
          {uploading ? 'מעלה...' : 'העלה'}
        </button>
        <button
          type="button"
          onClick={() => setLibraryOpen(true)}
          className="flex flex-col items-center gap-1 p-2 rounded-lg border border-border bg-muted/40 hover:bg-muted hover:border-primary/50 transition-all text-[10px] font-semibold text-foreground"
        >
          <ImagePlus className="w-3.5 h-3.5" />
          ספרייה
        </button>
        <button
          type="button"
          onClick={() => setShowUrlInput(!showUrlInput)}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg border transition-all text-[10px] font-semibold ${
            showUrlInput
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-border bg-muted/40 hover:bg-muted hover:border-primary/50 text-foreground'
          }`}
        >
          <LinkIcon className="w-3.5 h-3.5" />
          URL
        </button>
      </div>

      {/* URL input (toggleable) */}
      {showUrlInput && (
        <Input
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="https://..."
          className="h-8 text-xs mt-1.5"
        />
      )}

      <MediaLibraryDialog
        open={libraryOpen}
        onOpenChange={setLibraryOpen}
        onSelect={onChange}
      />
    </div>
  );
}