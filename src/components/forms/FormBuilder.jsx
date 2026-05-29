import { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Plus, GripVertical, Settings, Trash2, ChevronLeft, Eye, Save, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import FieldTypePicker from './FieldTypePicker';
import FieldSettingsPanel from './FieldSettingsPanel';
import FormSettingsPanel from './FormSettingsPanel';
import FormRenderer from './FormRenderer';
import { createField, createPage, getFieldType } from '@/lib/formFieldTypes';

export default function FormBuilder({ form, onSave, onClose }) {
  const [data, setData] = useState({
    pages: [createPage('עמוד 1')],
    design: {},
    submission_settings: { success_message: 'תודה! קיבלנו את פנייתך' },
    ...form,
  });
  const [activePageIdx, setActivePageIdx] = useState(0);
  const [selectedFieldId, setSelectedFieldId] = useState(null);
  const [view, setView] = useState('builder'); // builder | preview
  const [saving, setSaving] = useState(false);

  const pages = data.pages || [];
  const activePage = pages[activePageIdx];
  const allFields = pages.flatMap(p => p.fields || []);
  const selectedField = allFields.find(f => f.id === selectedFieldId);

  const updateData = (patch) => setData(d => ({ ...d, ...patch }));

  const updatePage = (idx, patch) => {
    const next = [...pages];
    next[idx] = { ...next[idx], ...patch };
    updateData({ pages: next });
  };

  const addField = (type) => {
    const field = createField(type);
    updatePage(activePageIdx, { fields: [...(activePage.fields || []), field] });
    setSelectedFieldId(field.id);
  };

  const updateField = (updated) => {
    const next = (activePage.fields || []).map(f => f.id === updated.id ? updated : f);
    updatePage(activePageIdx, { fields: next });
  };

  const deleteField = (id) => {
    updatePage(activePageIdx, { fields: (activePage.fields || []).filter(f => f.id !== id) });
    if (selectedFieldId === id) setSelectedFieldId(null);
  };

  const reorderFields = (result) => {
    if (!result.destination) return;
    const fields = [...(activePage.fields || [])];
    const [moved] = fields.splice(result.source.index, 1);
    fields.splice(result.destination.index, 0, moved);
    updatePage(activePageIdx, { fields });
  };

  const addPage = () => {
    const next = [...pages, createPage(`עמוד ${pages.length + 1}`)];
    updateData({ pages: next });
    setActivePageIdx(next.length - 1);
  };

  const deletePage = (idx) => {
    if (pages.length <= 1) return;
    const next = pages.filter((_, i) => i !== idx);
    updateData({ pages: next });
    setActivePageIdx(Math.max(0, idx - 1));
  };

  const handleSave = async () => {
    setSaving(true);
    await onSave(data);
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col" dir="rtl">
      {/* Header */}
      <div className="h-14 border-b bg-card flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onClose}>
            <ChevronLeft className="w-4 h-4 ml-1" /> חזרה
          </Button>
          <div className="w-px h-6 bg-border" />
          <Input
            value={data.name || ''}
            onChange={e => updateData({ name: e.target.value })}
            placeholder="שם הטופס"
            className="h-8 w-64 font-semibold"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-muted rounded-lg p-0.5">
            <button onClick={() => setView('builder')} className={`px-3 py-1 text-xs rounded-md font-medium ${view === 'builder' ? 'bg-card shadow-sm' : 'text-muted-foreground'}`}>
              עריכה
            </button>
            <button onClick={() => setView('preview')} className={`px-3 py-1 text-xs rounded-md font-medium flex items-center gap-1 ${view === 'preview' ? 'bg-card shadow-sm' : 'text-muted-foreground'}`}>
              <Eye className="w-3 h-3" /> תצוגה
            </button>
          </div>
          <Button onClick={handleSave} disabled={saving} size="sm">
            <Save className="w-4 h-4 ml-1" />
            {saving ? 'שומר...' : 'שמור'}
          </Button>
        </div>
      </div>

      {/* Main area */}
      <div className="flex-1 flex overflow-hidden">
        {view === 'preview' ? (
          <div className="flex-1 overflow-y-auto bg-muted/30 p-8 flex items-start justify-center">
            <div className="w-full max-w-2xl">
              <FormRenderer form={{ ...data, id: data.id || 'preview' }} />
            </div>
          </div>
        ) : (
          <>
            {/* Left sidebar - field types + form settings */}
            <div className="w-72 border-l bg-card overflow-y-auto shrink-0">
              <Tabs defaultValue="fields">
                <TabsList className="w-full rounded-none border-b">
                  <TabsTrigger value="fields" className="flex-1">שדות</TabsTrigger>
                  <TabsTrigger value="settings" className="flex-1">הגדרות</TabsTrigger>
                </TabsList>
                <TabsContent value="fields" className="m-0">
                  <FieldTypePicker onAdd={addField} />
                </TabsContent>
                <TabsContent value="settings" className="m-0">
                  <FormSettingsPanel form={data} onChange={setData} />
                </TabsContent>
              </Tabs>
            </div>

            {/* Center - canvas */}
            <div className="flex-1 overflow-y-auto bg-muted/30 p-6">
              {/* Pages tabs */}
              {pages.length > 1 || data.pages?.length === 1 ? (
                <div className="flex items-center gap-1.5 mb-4 flex-wrap">
                  {pages.map((p, i) => (
                    <button
                      key={p.id}
                      onClick={() => setActivePageIdx(i)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                        activePageIdx === i ? 'bg-primary text-primary-foreground border-primary' : 'bg-card hover:bg-muted'
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                  <button onClick={addPage} className="px-2 py-1.5 rounded-lg text-xs font-medium border border-dashed flex items-center gap-1 hover:bg-muted">
                    <Plus className="w-3 h-3" /> הוסף עמוד
                  </button>
                  {pages.length > 1 && (
                    <button onClick={() => deletePage(activePageIdx)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg mr-auto">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ) : null}

              {/* Page details */}
              {activePage && (
                <div className="mb-4 bg-card border rounded-xl p-4 space-y-2">
                  <Input
                    value={activePage.name || ''}
                    onChange={e => updatePage(activePageIdx, { name: e.target.value })}
                    placeholder="כותרת עמוד"
                    className="h-8 font-semibold border-0 px-0 focus-visible:ring-0 text-base"
                  />
                  <Input
                    value={activePage.description || ''}
                    onChange={e => updatePage(activePageIdx, { description: e.target.value })}
                    placeholder="תיאור עמוד (אופציונלי)"
                    className="h-7 text-sm border-0 px-0 text-muted-foreground focus-visible:ring-0"
                  />
                </div>
              )}

              {/* Fields list */}
              {activePage && (activePage.fields || []).length === 0 ? (
                <div className="bg-card border-2 border-dashed rounded-xl p-12 text-center">
                  <FileText className="w-10 h-10 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">בחר סוג שדה מהצד והוסף לטופס</p>
                </div>
              ) : (
                <DragDropContext onDragEnd={reorderFields}>
                  <Droppable droppableId="fields">
                    {(provided) => (
                      <div ref={provided.innerRef} {...provided.droppableProps} className="space-y-2">
                        {(activePage?.fields || []).map((field, i) => {
                          const type = getFieldType(field.type);
                          const Icon = type.icon;
                          const isSelected = selectedFieldId === field.id;
                          return (
                            <Draggable key={field.id} draggableId={field.id} index={i}>
                              {(prov) => (
                                <div
                                  ref={prov.innerRef}
                                  {...prov.draggableProps}
                                  onClick={() => setSelectedFieldId(field.id)}
                                  className={`bg-card border rounded-xl p-3 flex items-center gap-3 cursor-pointer transition-all ${
                                    isSelected ? 'border-primary shadow-md ring-2 ring-primary/20' : 'hover:border-primary/50'
                                  }`}
                                >
                                  <span {...prov.dragHandleProps} className="cursor-grab text-muted-foreground">
                                    <GripVertical className="w-4 h-4" />
                                  </span>
                                  <Icon className="w-4 h-4 text-primary shrink-0" />
                                  <div className="flex-1 min-w-0">
                                    <div className="text-sm font-medium truncate">
                                      {field.label} {field.required && <span className="text-red-500">*</span>}
                                    </div>
                                    <div className="text-[11px] text-muted-foreground">{type.label}</div>
                                  </div>
                                  <button
                                    onClick={(e) => { e.stopPropagation(); deleteField(field.id); }}
                                    className="p-1 text-muted-foreground hover:text-red-500"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              )}
                            </Draggable>
                          );
                        })}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </DragDropContext>
              )}
            </div>

            {/* Right - field settings */}
            {selectedField && (
              <FieldSettingsPanel
                field={selectedField}
                allFields={allFields}
                onChange={updateField}
                onClose={() => setSelectedFieldId(null)}
                onDelete={() => deleteField(selectedField.id)}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}