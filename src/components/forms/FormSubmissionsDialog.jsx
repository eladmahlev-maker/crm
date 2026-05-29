import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Download, Inbox } from 'lucide-react';
import { format } from 'date-fns';

export default function FormSubmissionsDialog({ form, open, onClose }) {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open && form?.id) {
      setLoading(true);
      base44.entities.FormSubmission.filter({ form_id: form.id }, '-created_date', 200)
        .then(setSubmissions)
        .finally(() => setLoading(false));
    }
  }, [open, form?.id]);

  // Collect all unique field labels (use field id -> label map from form)
  const fieldsMap = (form?.pages || []).flatMap(p => p.fields || []).reduce((acc, f) => {
    acc[f.id] = f.label;
    return acc;
  }, {});
  const fieldIds = Object.keys(fieldsMap);

  const exportCsv = () => {
    const headers = ['תאריך', ...fieldIds.map(id => fieldsMap[id] || id)];
    const rows = submissions.map(s => [
      format(new Date(s.created_date), 'dd/MM/yyyy HH:mm'),
      ...fieldIds.map(id => {
        const v = s.submitted_data?.[id];
        return Array.isArray(v) ? v.join('; ') : (v ?? '');
      }),
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${form.name}_submissions.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[85vh] flex flex-col" dir="rtl">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>שליחות: {form?.name} ({submissions.length})</span>
            {submissions.length > 0 && (
              <Button onClick={exportCsv} variant="outline" size="sm">
                <Download className="w-4 h-4 ml-1" /> ייצוא CSV
              </Button>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-auto">
          {loading ? (
            <div className="py-12 text-center text-muted-foreground">טוען...</div>
          ) : submissions.length === 0 ? (
            <div className="py-12 text-center">
              <Inbox className="w-12 h-12 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">אין עדיין שליחות לטופס זה</p>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-muted/50 sticky top-0">
                <tr>
                  <th className="text-right p-2 text-xs font-semibold">תאריך</th>
                  {fieldIds.map(id => (
                    <th key={id} className="text-right p-2 text-xs font-semibold">{fieldsMap[id]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {submissions.map(s => (
                  <tr key={s.id} className="border-t hover:bg-muted/30">
                    <td className="p-2 text-xs text-muted-foreground whitespace-nowrap">
                      {format(new Date(s.created_date), 'dd/MM/yyyy HH:mm')}
                    </td>
                    {fieldIds.map(id => {
                      const v = s.submitted_data?.[id];
                      const display = Array.isArray(v) ? v.join(', ') : v;
                      const isUrl = typeof display === 'string' && display.startsWith('http');
                      return (
                        <td key={id} className="p-2 text-xs max-w-[200px] truncate">
                          {isUrl ? <a href={display} target="_blank" rel="noopener" className="text-primary underline">צפה</a> : (display ?? '—')}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}