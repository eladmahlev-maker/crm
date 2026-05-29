import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Drawer for editing form-level design and submission settings
export default function FormSettingsPanel({ form, onChange }) {
  const design = form.design || {};
  const settings = form.submission_settings || {};

  const updateDesign = (key, val) => onChange({ ...form, design: { ...design, [key]: val } });
  const updateSettings = (key, val) => onChange({ ...form, submission_settings: { ...settings, [key]: val } });

  return (
    <div className="p-4" dir="rtl">
      <Tabs defaultValue="design">
        <TabsList className="w-full">
          <TabsTrigger value="design" className="flex-1">עיצוב</TabsTrigger>
          <TabsTrigger value="submission" className="flex-1">שליחה</TabsTrigger>
          <TabsTrigger value="custom" className="flex-1">מתקדם</TabsTrigger>
        </TabsList>

        <TabsContent value="design" className="space-y-3 mt-4">
          <div>
            <Label className="text-xs">צבע ראשי</Label>
            <div className="flex gap-2 mt-1">
              <input type="color" value={design.primary_color || '#6366f1'} onChange={e => updateDesign('primary_color', e.target.value)} className="w-9 h-9 rounded border cursor-pointer" />
              <Input value={design.primary_color || '#6366f1'} onChange={e => updateDesign('primary_color', e.target.value)} className="h-9 font-mono text-sm" />
            </div>
          </div>
          <div>
            <Label className="text-xs">צבע רקע</Label>
            <div className="flex gap-2 mt-1">
              <input type="color" value={design.background_color || '#ffffff'} onChange={e => updateDesign('background_color', e.target.value)} className="w-9 h-9 rounded border cursor-pointer" />
              <Input value={design.background_color || '#ffffff'} onChange={e => updateDesign('background_color', e.target.value)} className="h-9 font-mono text-sm" />
            </div>
          </div>
          <div>
            <Label className="text-xs">פונט</Label>
            <Input value={design.font_family || 'Heebo'} onChange={e => updateDesign('font_family', e.target.value)} className="h-9 mt-1" />
          </div>
          <div>
            <Label className="text-xs">טקסט כפתור שליחה</Label>
            <Input value={design.button_text || ''} onChange={e => updateDesign('button_text', e.target.value)} placeholder="שלח" className="h-9 mt-1" />
          </div>
        </TabsContent>

        <TabsContent value="submission" className="space-y-3 mt-4">
          <div>
            <Label className="text-xs">הודעת הצלחה</Label>
            <Textarea value={settings.success_message || ''} onChange={e => updateSettings('success_message', e.target.value)} placeholder="תודה! קיבלנו את פנייתך" className="mt-1 text-sm h-20" />
          </div>
          <div>
            <Label className="text-xs">קישור להפניה (אחרי שליחה)</Label>
            <Input value={settings.redirect_url || ''} onChange={e => updateSettings('redirect_url', e.target.value)} placeholder="https://..." className="h-9 mt-1" />
          </div>
          <div>
            <Label className="text-xs">שלח התראה לאימייל</Label>
            <Input value={settings.send_email_to || ''} onChange={e => updateSettings('send_email_to', e.target.value)} placeholder="you@example.com" className="h-9 mt-1" />
          </div>
          <div className="flex items-center justify-between p-2 rounded-lg bg-muted/30 border">
            <Label className="text-xs font-semibold">שמור כליד במערכת</Label>
            <Switch checked={!!settings.save_as_lead} onCheckedChange={v => updateSettings('save_as_lead', v)} />
          </div>
        </TabsContent>

        <TabsContent value="custom" className="space-y-3 mt-4">
          <div>
            <Label className="text-xs">CSS מותאם אישית</Label>
            <Textarea value={design.custom_css || ''} onChange={e => updateDesign('custom_css', e.target.value)} placeholder=".my-form { ... }" className="mt-1 font-mono text-xs h-28" />
          </div>
          <div>
            <Label className="text-xs">HTML ל-head (סקריפטים, אנליטיקס)</Label>
            <Textarea value={design.custom_html_head || ''} onChange={e => updateDesign('custom_html_head', e.target.value)} placeholder="<script>...</script>" className="mt-1 font-mono text-xs h-20" />
          </div>
          <div>
            <Label className="text-xs">HTML ל-body (אחרי הטופס)</Label>
            <Textarea value={design.custom_html_body || ''} onChange={e => updateDesign('custom_html_body', e.target.value)} placeholder="<div>...</div>" className="mt-1 font-mono text-xs h-20" />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}